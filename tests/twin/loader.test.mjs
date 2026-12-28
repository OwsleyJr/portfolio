import test from "node:test";
import assert from "node:assert/strict";
import { loadTwin } from "../../scripts/prepare-twin.mjs";

test("public builds never fetch", async () => {
  let calls = 0;
  assert.equal(
    await loadTwin({}, () => {
      calls++;
    }),
    "",
  );
  assert.equal(calls, 0);
});

test("incomplete, preview or ambiguous private builds fail before transport", async () => {
  let calls = 0;
  for (const env of [
    { TWIN_MODE: "required" },
    { TWIN_MODE: "require" },
    { TWIN_TOKEN: "test" },
    { TWIN_MODE: "required", TWIN_TOKEN: "test", VERCEL_ENV: "preview" },
    { TWIN_MODE: "required", TWIN_TOKEN: "test", VERCEL: "1" },
  ])
    await assert.rejects(
      loadTwin(env, () => {
        calls++;
      }),
      /configuration/,
    );
  assert.equal(calls, 0);
});

const required = { TWIN_MODE: "required", TWIN_TOKEN: "synthetic-only" };
test("remote errors fail closed without disclosing upstream text", async () => {
  for (const fail of [
    () => new Response("synthetic-only", { status: 403 }),
    () => {
      throw Error("synthetic-only");
    },
  ]) {
    await assert.rejects(loadTwin(required, fail), {
      message: "Unable to prepare pinned twin",
    });
  }
});

import { assemble } from "../../scripts/prepare-twin.mjs";
const topics =
  "identity background career engineering artificial-intelligence bitcoin projects homelab interests travel professional-inquiries".split(
    " ",
  );
const manifest = {
  version: "1.0.0",
  language: "en",
  subject: "Brandon Cohen",
  knowledge: topics.map((k) => `knowledge/${k}.md`),
  personality: Object.fromEntries(
    ["boundaries", "communication", "humor", "examples"].map((k) => [
      k,
      `personality/${k}.md`,
    ]),
  ),
};
const raw = JSON.stringify(manifest);
const doc = (path) =>
  `---\nid: ${path.split("/")[1].slice(0, -3)}\nclassification: profile\nreview: review-change\n---\n# Example\n\nTest body.`;

test("only the pinned paths are read and metadata stays out of context", async () => {
  const paths = [];
  const result = await assemble(raw, (p) => {
    paths.push(p);
    return doc(p);
  });
  assert.deepEqual(paths, [
    ...Object.values(manifest.personality),
    ...manifest.knowledge,
  ]);
  assert.equal(
    result.body,
    Array(15).fill("# Example\n\nTest body.").join("\n\n"),
  );
});
test("unsafe or incomplete manifest rejected before any document read", async () => {
  let calls = 0;
  for (const bad of [
    raw.replace("identity", "../private"),
    raw.replace("identity", "career"),
    raw.replace("1.0.0", "2.0.0"),
    raw.replace("boundaries", "notes"),
    "{}",
  ]) {
    await assert.rejects(
      assemble(bad, () => {
        calls++;
      }),
    );
  }
  assert.equal(calls, 0);
});
test("wrong entry id, missing metadata and empty bodies rejected", async () => {
  for (const change of [
    (s) => s.replace("id: boundaries", "id: identity"),
    (s) => s.replace("review:", "invalid:"),
    (s) => s.replace("Test body.", ""),
  ]) {
    await assert.rejects(assemble(raw, (p) => change(doc(p))));
  }
});
test("well formed but unreviewed snapshot fails the pin", async () => {
  let calls = 0;
  await assert.rejects(
    loadTwin(required, async (url, opts) => {
      calls++;
      const u = new URL(url);
      assert.equal(u.origin, "https://api.github.com");
      assert.equal(opts.redirect, "error");
      assert.equal(opts.headers.Authorization, "Bearer synthetic-only");
      assert.match(u.search, /^\?ref=[0-9a-f]{40}$/);
      return new Response(
        calls === 1 ? raw : doc(u.pathname.split("/contents/")[1]),
      );
    }),
    /Unable to prepare/,
  );
  assert.equal(calls, 16);
});

test("oversized remote documents fail without further requests", async () => {
  let calls = 0;
  await assert.rejects(
    loadTwin(required, () => {
      calls++;
      return new Response(raw.padEnd(16385));
    }),
    /Unable to prepare/,
  );
  assert.equal(calls, 1);
});
