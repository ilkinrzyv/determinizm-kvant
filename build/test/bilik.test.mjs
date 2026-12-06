// Bələdçi (build/bilik.js) on the built index docs/bilik.json: run `python build/build_site.py` first.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fold, makeIndex, search, snippet } from "../bilik.js";

const data = JSON.parse(readFileSync(new URL("../../docs/bilik.json", import.meta.url), "utf8"));
const ix = makeIndex(data);
const top = (q, n = 3) => search(ix, q).sections.slice(0, n).map((r) => r.sec[2] || r.sec[3]);

test("folding: Azerbaijani letters, capitals and typing without them", () => {
  assert.equal(fold("Ölçmə İRADƏ Şrödinger ağıl"), "olcme irade srodinger agil");
  assert.deepEqual(top("olcme problemi"), top("ölçmə problemi"));
});

test("the guide's own questions and claims come from the text", () => {
  assert.equal(data.q.filter(([t]) => t.startsWith("C.")).length, 7);
  assert.equal(data.c.length, 7);
  assert.ok(data.t.length >= 25);
  for (const [, href] of [...data.q, ...data.c]) assert.match(href, /^[\w-]+\.html#[\w-]+$/);
});

test("ranking: the sections a reader expects come first", () => {
  assert.equal(top("3.7")[0], "3.7");
  assert.equal(top("C.2")[0], "C.2");
  assert.ok(top("Bell teoremi lokallıq").some((n) => ["5.3", "5.5", "C.2"].includes(n)));
  assert.ok(top("Şrödingerin pişiyi").includes("4.2"));
  assert.ok(top("Laplas demonu").includes("1.1"));
  assert.ok(top("Born qaydası ehtimal").includes("3.4"));
  assert.equal(search(ix, "").sections.length, 0);
});

test("glossary: naming a term shows its entry", () => {
  const t = search(ix, "dekogerensiya").terms;
  assert.ok(t.length >= 1 && fold(t[0][0]).includes("dekogerensiya"));
});

test("snippet marks the matched words and escapes HTML", () => {
  const s = snippet("Bell teoremi <b> lokallığı hədəf alır", ["bell", "lokal"]);
  assert.match(s, /<mark>Bell<\/mark>/);
  assert.match(s, /<mark>lokallığı<\/mark>/);
  assert.match(s, /&lt;b&gt;/);
});
