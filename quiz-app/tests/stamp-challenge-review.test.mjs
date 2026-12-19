import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("../stamp-challenge.js", import.meta.url), "utf8");

test("teacher review shows pending debits and credits without changing the ledger", async () => {
  let html = "";
  const list = {
    get innerHTML() { return html; },
    set innerHTML(value) { html = value; },
    querySelectorAll() { return []; },
  };
  const document = {
    createElement() {
      return { textContent: "", className: "", dataset: {}, setAttribute() {}, append() {}, remove() {}, replaceChildren() {} };
    },
    head: { append() {} },
    body: { append() {} },
    querySelector() { return null; },
    getElementById(id) { return id === "challenge-report" ? list : null; },
  };
  const calls = [];
  const rewards = [
    { id: 11, name: "Lucy Lei", student_no: "T20280209", class_name: "AS-C", day: "2026-12-19", kind: "entry-fee", delta: -1, status: "pending" },
    { id: 12, name: "Yohann Zhou", student_no: "T20281022", class_name: "AS-F", day: "2026-12-19", kind: "entry-back", delta: 1, status: "pending" },
  ];
  const fetch = async (url, options) => {
    calls.push({ url, options, body: JSON.parse(options.body) });
    return { ok: true, json: async () => ({ rewards }) };
  };
  const window = {
    SUPABASE_CONFIG: { url: "https://example.test" },
    ChemBankSession: { student: () => ({ track: "teacher" }), withStudent: value => value },
  };
  vm.runInNewContext(source, { window, document, fetch, console, setInterval: () => 1, clearInterval() {} });

  window.loadChemistryChallengeReport("teacher-token");
  await new Promise(resolve => setImmediate(resolve));

  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://example.test/functions/v1/chemistry-challenge");
  assert.deepEqual(calls[0].body, { action: "report", teacher_token: "teacher-token" });
  assert.match(html, /2 项待审核（加章 1 · 扣章 1）/);
  assert.match(html, /参加挑战 · 扣除入场章/);
  assert.match(html, /扣章 −1/);
  assert.match(html, /加章 \+1/);
  assert.match(html, /待审核/);
  assert.match(html, /未点 Join 也会进入此列表/);
});
