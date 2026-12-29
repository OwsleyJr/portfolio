// Loopback only. Use the synthetic configuration documented in README.
const test = require("node:test"),
  assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const base = "http://127.0.0.1:3131",
  path = "/resume/private",
  token = "synthetic-only-test-data",
  phone = "2025550142";
function verify(bytes, privateCopy) {
  assert.equal(bytes.subarray(0, 5).toString(), "%PDF-");
  const text = execFileSync("pdftotext", ["-", "-"], {
    input: bytes,
    encoding: "utf8",
  });
  assert.match(text, /Brandon/i);
  assert.equal(text.includes(phone), privateCopy);
  assert.equal(text.split("\f").length, 2);
}
test("public GET never selects private data, including legacy links", async () => {
  for (const query of ["", "?download=1", "?key=" + token]) {
    const r = await fetch(base + "/resume.pdf" + query);
    assert.equal(r.status, 200);
    verify(Buffer.from(await r.arrayBuffer()), false);
    assert.match(
      r.headers.get("content-disposition"),
      query.includes("download") ? /attachment/ : /inline/,
    );
    assert.match(
      r.headers.get("cache-control"),
      query.includes("key") ? /no-store/ : /public/,
    );
  }
});
function guard(r) {
  assert.match(r.headers.get("cache-control"), /private, no-store/);
  assert.match(r.headers.get("x-robots-tag"), /noindex/);
  assert.equal(r.headers.get("set-cookie"), null);
}
test("bookmark is a standalone password form", async () => {
  const r = await fetch(base + path);
  assert.equal(r.status, 200);
  guard(r);
  const html = await r.text();
  assert.match(html, /autocomplete="current-password"/);
  assert.doesNotMatch(html, /<script/);
  assert(!html.includes(token) && !html.includes(phone));
});
const post = (password, origin = base) =>
  fetch(base + path, {
    method: "POST",
    headers: { origin },
    body: new URLSearchParams({ password }),
    redirect: "manual",
  });
test("only same-origin authenticated POST downloads private PDF", async () => {
  for (const [password, origin, status] of [
    [token, "https://example.org", 403],
    ["incorrect", base, 401],
    [token, base, 200],
  ]) {
    const r = await post(password, origin);
    assert.equal(r.status, status);
    guard(r);
    if (status === 200) {
      assert.match(r.headers.get("content-disposition"), /attachment/);
      verify(Buffer.from(await r.arrayBuffer()), true);
    } else {
      const html = await r.text();
      assert(!html.includes(phone) && !html.includes(password));
    }
  }
});
test("mobile and desktop download from a clean URL without scripts", async () => {
  const b = await require("playwright-core").chromium.launch({
    channel: "chrome",
  });
  try {
    for (const width of [390, 1366]) {
      const page = await b.newPage({
        viewport: { width, height: 740 },
        javaScriptEnabled: false,
        acceptDownloads: true,
      });
      page.setDefaultTimeout(5000);
      const urls = [];
      page.on("request", (req) => urls.push(req.url()));
      const r = await page.goto(base + path);
      assert.equal(r.status(), 200);
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      const input = page.getByLabel("Password", { exact: true });
      await input.fill(token);
      const [download] = await Promise.all([
        page.waitForEvent("download"),
        page.getByRole("button", { name: "Download private résumé" }).click(),
      ]);
      assert.equal(download.suggestedFilename(), "Brandon_Cohen_Resume.pdf");
      verify(require("node:fs").readFileSync(await download.path()), true);
      assert.equal(page.url(), base + path);
      assert(urls.every((url) => !url.includes(token)));
      await page.close();
    }
  } finally {
    await b.close();
  }
});
test("loopback throttles repeated submissions before rendering", async () => {
  let r;
  for (let i = 0; i < 6; i++) {
    r = await post("invalid");
    if (r.status === 429) break;
    assert.equal(r.status, 401);
  }
  assert.equal(r.status, 429);
  guard(r);
  assert.equal((await post(token)).status, 429);
});
