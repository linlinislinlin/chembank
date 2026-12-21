import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const page = readFileSync(new URL("../stamp-admin.html", import.meta.url), "utf8");
const deployedPage = readFileSync(new URL("../site/stamp-admin.html", import.meta.url), "utf8");

function section(id) {
  const start = page.indexOf(`id="${id}"`);
  assert.ok(start >= 0, `missing section ${id}`);
  const openTag = page.match(new RegExp(`<details\\b[^>]*id="${id}"[^>]*>`))?.[0];
  assert.ok(openTag, `${id} must be a details element`);
  const end = page.indexOf("</details>", start);
  return { openTag, content: page.slice(page.indexOf(">", start) + 1, end) };
}

test("Chemingo review and draw history are collapsed until the teacher opens them", () => {
  const challenge = section("challengeFold");
  assert.match(challenge.content, /<summary>.*Chemingo 打卡审核.*<\/summary>/);
  assert.match(challenge.content, /id="challenge-report"/);
  assert.doesNotMatch(challenge.openTag, /\sopen(?:\s|=|>)/);

  const draws = section("drawHistoryFold");
  assert.match(draws.content, /<summary>.*中奖记录.*<\/summary>/);
  for (const id of ["selectAll", "voidSelected", "redeemSelected", "list"]) {
    assert.match(draws.content, new RegExp(`id="${id}"`));
  }
  assert.doesNotMatch(draws.openTag, /\sopen(?:\s|=|>)/);
  assert.equal(deployedPage, page, "published site copy must match the source page");
});
