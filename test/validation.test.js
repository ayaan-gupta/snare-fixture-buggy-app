const test = require("node:test");
const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
const http = require("node:http");

const { sum } = require("../lib/sum");
const { average } = require("../lib/average");
const { double } = require("../lib/double");
const { max } = require("../lib/max");

// None of the four numeric functions validate their input today — each one
// silently returns NaN/garbage (or a native TypeError with no useful
// message) instead of a clear, catchable error. They're exported as a
// public library API, not just used via HTTP, so each function needs its
// own guard — a check only in server.js would not protect a caller that
// imports lib/sum.js etc directly.

test("sum rejects non-numeric input with a clear message", () => {
  assert.throws(() => sum([1, NaN, 3]), /nums must be|invalid|finite/i);
});

test("average rejects non-array input with a clear message", () => {
  assert.throws(() => average(null), /nums must be|invalid|finite|array/i);
});

test("double rejects non-numeric input with a clear message", () => {
  assert.throws(() => double(["a", "b"]), /nums must be|invalid|finite/i);
});

test("max rejects non-numeric input with a clear message", () => {
  assert.throws(() => max([1, undefined, 3]), /nums must be|invalid|finite/i);
});

// The HTTP layer must translate that into a real 400, not a 500 or a raw
// crash — this is what a customer actually observes, and it's the reported
// symptom. Boots the real app as a subprocess, same as the app is actually
// run in production (no supertest/mocking).
test("GET /sum parses repeated numeric query values", async () => {
  const { app } = require("../server");
  const server = app.listen(0);

  try {
    const port = server.address().port;
    const result = await new Promise((resolve, reject) => {
      http.get(`http://localhost:${port}/sum?nums=1&nums=2`, (res) => {
        let body = "";
        res.setEncoding("utf8");
        res.on("data", (chunk) => (body += chunk));
        res.on("end", () => resolve({ status: res.statusCode, body }));
      }).on("error", reject);
    });
    assert.deepStrictEqual(result, { status: 200, body: '{"sum":3}' });
  } finally {
    server.close();
  }
});

test("GET /sum with invalid input returns 400, not a crash", async () => {
  const port = 3999;
  const child = spawn("node", ["server.js"], {
    env: { ...process.env, PORT: String(port) },
    stdio: ["ignore", "pipe", "pipe"],
  });
  let stderr = "";
  child.stderr.on("data", (d) => (stderr += d.toString()));

  try {
    const status = await new Promise((resolve, reject) => {
      const deadline = Date.now() + 10_000;
      const tryConnect = () => {
        if (child.exitCode !== null) {
          reject(new Error(`server process exited early (code ${child.exitCode}): ${stderr}`));
          return;
        }
        const req = http.get(`http://localhost:${port}/sum?nums=1,abc,3`, (res) => {
          res.resume();
          resolve(res.statusCode);
        });
        req.on("error", () => {
          if (Date.now() > deadline) reject(new Error(`server did not become reachable: ${stderr}`));
          else setTimeout(tryConnect, 300);
        });
      };
      tryConnect();
    });
    assert.strictEqual(status, 400, `expected 400 for invalid input, got ${status}. stderr: ${stderr}`);
  } finally {
    child.kill();
  }
});
