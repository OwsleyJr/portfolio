// Start the public build on 127.0.0.1:3131. With Chrome and playwright-core
// on the Node module path, run: node --test tests/browser/reliability.cjs
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const baseURL = "http://127.0.0.1:3131";
let browser;
before(async () => {
  browser = await chromium.launch({ channel: "chrome" });
});
after(async () => browser?.close());
async function page(t, width = 1366, mode = "on") {
  const p = await browser.newPage({
    baseURL,
    viewport: { width, height: 840 },
    javaScriptEnabled: mode !== "off",
    reducedMotion: mode === "on" ? "reduce" : "no-preference",
    permissions: ["clipboard-write", "clipboard-read"],
  });
  t.after(() => p.close());
  p.setDefaultTimeout(3000);
  await p.route("**/*", (r) => {
    const req = r.request(),
      url = new URL(req.url());
    if (
      url.origin !== baseURL ||
      url.pathname === "/api/ask" ||
      (mode === "blocked" && req.resourceType() === "script")
    )
      return r.abort();
    return r.continue();
  });
  return p;
}
async function ready(p, path = "/") {
  await p.goto(path);
  await p
    .locator(
      '[aria-label="Switch to dark mode"],[aria-label="Switch to light mode"]',
    )
    .waitFor();
}
for (const width of [320, 390, 1366])
  for (const mode of ["off", "blocked"])
    for (const path of ["/", "/resume"])
      test(`readable ${path} ${width} ${mode}`, async (t) => {
        const p = await page(t, width, mode);
        await p.goto(path);
        await p.waitForTimeout(400);
        const title = p.locator("h1").first();
        assert(await title.isVisible());
        assert.equal(
          await title.evaluate((el) => {
            let opacity = 1;
            for (; el; el = el.parentElement)
              opacity *= Number(getComputedStyle(el).opacity);
            return opacity;
          }),
          1,
        );
        for (const selector of [
          'nav a[href="/#projects"]',
          ...(path === "/"
            ? ["#projects a", '#contact a[href^="mailto:"]']
            : ['a[href^="/resume.pdf"]']),
        ])
          assert(await p.locator(selector).first().isVisible(), selector);
        assert.equal(
          await p.evaluate(
            () => document.documentElement.scrollWidth - innerWidth,
          ),
          0,
        );
        assert.deepEqual(
          await p
            .locator("button:enabled:visible,input:enabled:visible")
            .evaluateAll((nodes) =>
              nodes
                .filter((n) => !n.closest("[inert]"))
                .map((n) => n.outerHTML.slice(0, 60)),
            ),
          [],
        );
      });
test("reduced motion and normal entrance", async (t) => {
  const p = await page(t);
  await ready(p);
  const style = () =>
    p.evaluate(() => {
      const s = getComputedStyle(document.querySelector("#main-content > div"));
      return [
        getComputedStyle(document.documentElement).scrollBehavior,
        s.animationDuration,
        s.animationName,
      ];
    });
  assert.deepEqual(await style(), ["auto", "0s", "none"]);
  await p.keyboard.press("Control+k");
  await p.getByRole("dialog").waitFor();
  assert.equal(await p.evaluate(() => document.getAnimations().length), 0);
  await p.emulateMedia({ reducedMotion: "no-preference" });
  assert.deepEqual(await style(), ["smooth", "0.2s", "page-enter"]);
});
const email = "brandon@z3hn.dev";
async function target(p, kind) {
  await ready(p, kind === "markdown" ? "/?view=agent" : "/");
  if (kind === "markdown") return p.getByText("Copy Markdown", { exact: true });
  if (kind === "palette") {
    await p.keyboard.press("Control+k");
    return p
      .getByRole("dialog")
      .getByText("Copy email address", { exact: true });
  }
  if (kind === "chat") {
    const input = p.getByPlaceholder("Ask me anything…");
    await input.fill("How can I reach you?");
    await input.press("Enter");
    await p.locator('button[aria-label="Copy email address"]').nth(1).waitFor();
  }
  return p.getByLabel("Copy email address", { exact: true }).first();
}
for (const kind of ["palette", "contact", "chat", "markdown"])
  for (const mode of ["denied", "missing", "success"])
    test(`${kind} ${mode}`, async (t) => {
      const p = await page(t, 390);
      if (mode !== "success")
        await p.addInitScript((m) => {
          Object.defineProperty(navigator, "clipboard", {
            value:
              m === "missing"
                ? undefined
                : {
                    writeText() {
                      window.attempted = true;
                      return Promise.reject(
                        new DOMException("Denied", "NotAllowedError"),
                      );
                    },
                  },
          });
        }, mode);
      const button = await target(p, kind);
      await button.click();
      const expected =
        kind === "markdown"
          ? await (await p.request.get("/llms.txt")).text()
          : email;
      if (mode === "success") {
        await p
          .locator("[role=status]")
          .filter({ hasText: /copied/i })
          .first()
          .waitFor({ state: "attached" });
        assert.equal(
          await p.evaluate(() => navigator.clipboard.readText()),
          expected,
        );
        if (kind === "palette")
          await p.getByRole("dialog").waitFor({ state: "hidden" });
      } else {
        if (mode === "denied") assert(await p.evaluate(() => window.attempted));
        await p.waitForTimeout(750);
        const manual = p.locator("textarea[readonly]");
        assert(await manual.isVisible());
        assert.equal(await manual.inputValue(), expected);
        assert(
          await p
            .locator("[role=status]")
            .filter({ hasText: /couldn.t copy/i })
            .isVisible(),
        );
        if (kind === "palette") assert(await p.getByRole("dialog").isVisible());
      }
    });
for (const delayed of [false, true])
  test(`reopen palette, delayed=${delayed}`, async (t) => {
    const p = await page(t);
    if (delayed)
      await p.addInitScript(() => {
        navigator.clipboard.writeText = () =>
          new Promise((resolve) => {
            window.finishCopy = resolve;
          });
      });
    await (await target(p, "palette")).click();
    const dialog = p.getByRole("dialog");
    if (delayed) assert(!/Copied/.test(await dialog.innerText()));
    else
      await dialog
        .getByText(/Copied/)
        .first()
        .waitFor();
    await p.keyboard.press("Control+k");
    await dialog.waitFor({ state: "hidden" });
    await p.keyboard.press("Control+k");
    await dialog.waitFor();
    if (delayed) await p.evaluate(() => window.finishCopy());
    await p.waitForTimeout(850);
    assert(await dialog.isVisible());
    assert(!/Copied/.test(await dialog.innerText()));
  });

// Build and test with NEXT_PUBLIC_USE_API_ASK=true to exercise pending UI.
if (process.env.NEXT_PUBLIC_USE_API_ASK === "true") {
  for (const palette of [false, true])
    test(`static loading message, palette=${palette}`, async (t) => {
      const p = await page(t, 390);
      await ready(p);
      await p.evaluate(() => {
        const original = window.fetch;
        window.fetch = (url, options) =>
          url === "/api/ask" ? new Promise(() => {}) : original(url, options);
      });
      if (palette) await p.keyboard.press("Control+k");
      const input = palette
        ? p.getByRole("dialog").locator("input")
        : p.getByPlaceholder("Ask me anything…");
      await input.fill("Tell me about your projects");
      await input.press("Enter");
      await p.getByText("Thinking…", { exact: true }).waitFor();
      assert.equal(await p.evaluate(() => document.getAnimations().length), 0);
      assert.equal(await p.locator(".thinking-dot").count(), 3);
    });
}

test("native navigation and PDF when scripts are blocked", async (t) => {
  const p = await page(t, 390, "blocked");
  await p.goto("/resume");
  const pdf = await p.request.get(
    await p.locator('a[href^="/resume.pdf"]').first().getAttribute("href"),
  );
  assert(pdf.ok());
  assert.equal((await pdf.body()).subarray(0, 5).toString(), "%PDF-");
  await p.locator('nav a[href="/#projects"]').click();
  await p.waitForURL("**/#projects");
  await p.waitForFunction(
    () =>
      document.querySelector("#projects").getBoundingClientRect().top <
      innerHeight,
  );
});

test("typing a new command invalidates a pending copy", async (t) => {
  const p = await page(t);
  await p.addInitScript(() => {
    navigator.clipboard.writeText = () =>
      new Promise((resolve) => {
        window.finishCopy = resolve;
      });
  });
  await (await target(p, "palette")).click();
  const dialog = p.getByRole("dialog");
  await dialog.locator("input").fill("projects");
  await p.evaluate(() => window.finishCopy());
  await p.waitForTimeout(800);
  assert(await dialog.isVisible());
  assert.equal(await dialog.locator("input").inputValue(), "projects");
});
