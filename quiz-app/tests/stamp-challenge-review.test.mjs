import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("../stamp-challenge.js", import.meta.url), "utf8");

test("teacher review groups each child's day, selects all, and approves the signed batch", async () => {
  let html = "";
  let controls = new Map();
  const list = {
    get innerHTML() { return html; },
    set innerHTML(value) {
      html = value;
      controls = new Map();
      for (const id of ["chSelectAll", "chApproveSelected", "chVoidSelected"]) {
        if (!value.includes(`id="${id}"`)) continue;
        controls.set(`#${id}`, {
          onclick: null,
          disabled: new RegExp(`id="${id}"[^>]*\\bdisabled\\b`).test(value),
        });
      }
    },
    querySelector(selector) { return controls.get(selector) || null; },
    querySelectorAll() { return []; },
  };
  const rewards = [
    { id: 10, name: "Lucy Lei", student_no: "T20280209", class_name: "AS-C", day: "2026-12-19", kind: "entry-back", delta: 1, status: "approved", approved_at: "2026-12-19T05:50:00Z" },
    { id: 11, name: "Lucy Lei", student_no: "T20280209", class_name: "AS-C", day: "2026-12-19", kind: "entry-fee", delta: -1, status: "pending" },
    { id: 12, name: "Lucy Lei", student_no: "T20280209", class_name: "AS-C", day: "2026-12-19", kind: "entry-back", delta: 1, status: "pending" },
    { id: 13, name: "Lucy Lei", student_no: "T20280209", class_name: "AS-C", day: "2026-12-19", kind: "daily-bonus", delta: 1, status: "pending" },
    { id: 14, name: "Yohann Zhou", student_no: "T20281022", class_name: "AS-F", day: "2026-12-19", kind: "entry-fee", delta: -1, status: "pending" },
    { id: 15, name: "Yohann Zhou", student_no: "T20281022", class_name: "AS-F", day: "2026-12-19", kind: "entry-back", delta: 1, status: "pending" },
  ];
  const calls = [];
  const prompts = [];
  const alerts = [];
  const fetch = async (url, options) => {
    const body = JSON.parse(options.body);
    calls.push({ url, options, body });
    if (body.action === "approve_batch") {
      for (const id of body.reward_ids) {
        const row = rewards.find(reward => reward.id === id);
        row.status = "approved";
        row.approved_at = "2026-12-19T06:00:00Z";
      }
      return { ok: true, json: async () => ({ ok: true, processed: 5, already: 0, skipped: 0, added: 3, deducted: 2, net: 1 }) };
    }
    return { ok: true, json: async () => ({ rewards: rewards.map(reward => ({ ...reward })) }) };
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
  const window = {
    SUPABASE_CONFIG: { url: "https://example.test" },
    ChemBankSession: { student: () => ({ track: "teacher" }), withStudent: value => value },
  };
  const confirm = message => { prompts.push(message); return true; };
  const alert = message => { alerts.push(message); };
  vm.runInNewContext(source, { window, document, fetch, confirm, alert, console, setInterval: () => 1, clearInterval() {} });

  window.loadChemistryChallengeReport("teacher-token");
  await new Promise(resolve => setImmediate(resolve));

  assert.equal(calls.length, 1);
  assert.deepEqual(calls[0].body, { action: "report", teacher_token: "teacher-token" });
  assert.equal((html.match(/<section class="ch-group/g) || []).length, 2, "one card per child per day");
  const cards = html.split("<section class=\"ch-group").slice(1);
  const lucy = cards.find(card => card.includes("Lucy Lei"));
  const yohann = cards.find(card => card.includes("Yohann Zhou"));
  assert.ok(lucy && yohann);
  assert.match(lucy, /参加挑战 · 扣除入场章/);
  assert.match(lucy, /完成 1 关 · 赚回报名章/);
  assert.match(lucy, /两关达标 · 每日奖励/);
  assert.match(lucy, /净变化 \+1 枚/);
  assert.match(yohann, /净变化 0 枚/);
  const processedFold = lucy.match(/<details class="ch-processed"[^>]*>/)?.[0];
  assert.ok(processedFold, "processed items in a partially completed group are placed in a fold");
  assert.doesNotMatch(processedFold, /\sopen(?:\s|=|>)/, "processed items start folded");
  assert.match(lucy, /已处理 1 项 · 点击查看明细/);
  assert.match(html, />全选待审核 \(5\)</);
  assert.match(html, />通过所选 \(0\)</);

  const selectAll = list.querySelector("#chSelectAll");
  assert.equal(selectAll.disabled, false);
  selectAll.onclick();
  assert.match(html, />取消全选 \(5\)</);
  assert.match(html, /已选 5 条 · 加章 3 项 \+3 · 扣章 2 项 −2 · 净变化 \+1 枚/);
  assert.match(html, />通过所选 \(5\)</);

  await list.querySelector("#chApproveSelected").onclick();
  assert.deepEqual(calls[1].body, { action: "approve_batch", teacher_token: "teacher-token", reward_ids: [11, 12, 13, 14, 15] });
  assert.match(prompts[0], /加章 3 条（\+3 枚）· 扣章 2 条（−2 枚）· 净变化 \+1 枚/);
  assert.match(alerts[0], /已通过 5 条：加章 3 枚，扣章 2 枚，净变化 \+1 枚/);
  assert.equal(calls[2].body.action, "report");
  assert.doesNotMatch(html, /data-reward-check/);
  const finishedGroups = html.match(/<details class="ch-group is-done"[^>]*>/g) || [];
  assert.equal(finishedGroups.length, 2, "fully processed groups become folds");
  for (const fold of finishedGroups) assert.doesNotMatch(fold, /\sopen(?:\s|=|>)/, "newly completed groups start folded");
  assert.equal((html.match(/已处理/g) || []).length, 2);
});

test("Chemingo displays two completed levels while the daily bonus awaits approval", async () => {
  const status = {};
  const join = {};
  const panel = {
    classList: { add() {} },
    querySelector(selector) { return selector === "button" ? join : status; },
  };
  const document = {
    createElement: () => ({}),
    head: { append() {} },
    getElementById: () => null,
    querySelector: selector => selector === "#challenge-student" ? panel : null,
  };
  const window = {
    SUPABASE_CONFIG: { url: "https://example.invalid" },
    ChemBankSession: { student: () => ({ track: "as" }), withStudent: x => x },
  };
  const fetch = async () => ({
    ok: true,
    json: async () => ({ active: true, joined: true, count: 2, qualified: 2, change: 1 }),
  });
  vm.runInNewContext(source, { document, window, fetch });
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(status.textContent, "2 levels completed today · Daily bonus earned.");
  assert.equal(join.hidden, true);
});
