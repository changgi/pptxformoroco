// server.js 실동작 테스트 — 키 없이 시작하지 않는지, 유효 형식 키면 HTML을 서빙하는지.
// 실행: node --test tests/node/
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const serverDir = path.resolve(here, "../../compagnon");
const server = path.join(serverDir, "server.js");

function run(env, untilMs = 4000) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [server], {
      cwd: serverDir,
      env: { ...process.env, ...env },
      stdio: ["ignore", "pipe", "pipe"],
    });
    let out = "";
    let err = "";
    child.stdout.on("data", (d) => (out += d.toString()));
    child.stderr.on("data", (d) => (err += d.toString()));
    const timer = setTimeout(() => resolve({ child, out, err, exited: null }), untilMs);
    child.on("exit", (code) => {
      clearTimeout(timer);
      resolve({ child, out, err, exited: code });
    });
  });
}

test("키가 없으면 1로 종료하고 안내를 출력한다", async () => {
  const r = await run({ ANTHROPIC_API_KEY: "" });
  assert.equal(r.exited, 1);
  assert.match(r.err, /API key|API 키/);
});

test("템플릿 키(플레이스홀더)도 거부한다", async () => {
  const r = await run({ ANTHROPIC_API_KEY: "sk-ant-your_key_here" });
  assert.equal(r.exited, 1);
});

test("형식이 맞는 키면 3939에서 HTML을 서빙한다", async () => {
  const port = 3941;
  const r = await run({ ANTHROPIC_API_KEY: "sk-ant-" + "x".repeat(64), PORT: String(port) }, 2500);
  try {
    if (r.exited !== null) {
      assert.fail(`서버가 일찍 종료했습니다: ${r.err.slice(0, 300)}`);
    }
    const res = await fetch(`http://127.0.0.1:${port}/`);
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.match(html, /Loi 69-99/);
    assert.ok(html.length > 5000, "본문이 너무 짧다 — 조각 HTML일 수 있다");
  } finally {
    if (r.exited === null) r.child.kill("SIGTERM");
  }
});

test("알 수 없는 경로는 404", async () => {
  const port = 3942;
  const r = await run({ ANTHROPIC_API_KEY: "sk-ant-" + "x".repeat(64), PORT: String(port) }, 2500);
  try {
    if (r.exited !== null) assert.fail("서버가 일찍 종료");
    const res = await fetch(`http://127.0.0.1:${port}/nope`);
    assert.equal(res.status, 404);
  } finally {
    if (r.exited === null) r.child.kill("SIGTERM");
  }
});
