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

async function openPalette(t, width = 390, motion = "reduce") {
  const p = await page(t, width);
  await p.setViewportSize({ width, height: 650 });
  await p.emulateMedia({ reducedMotion: motion });
  await ready(p);
  const opener = p.getByLabel("Open command palette and AI assistant");
  await opener.click();
  const dialog = p.getByRole("dialog"),
    input = dialog.locator("input");
  await input.waitFor();
  await p.waitForFunction(() => document.activeElement?.tagName === "INPUT");
  return { p, opener, dialog, input };
}
const focused = (locator) =>
  locator.evaluate((el) => el === document.activeElement);
test("palette cycles focus in both directions", async (t) => {
  const { p, dialog, input } = await openPalette(t);
  await p.keyboard.press("Shift+Tab");
  assert(
    await focused(
      dialog.getByText("Open raw /llms.txt", { exact: true }).locator(".."),
    ),
  );
  await p.keyboard.press("Tab");
  assert(await focused(input));
});
test("palette restores opener after dismissal with motion", async (t) => {
  const { p, opener, dialog } = await openPalette(t, 1366, "no-preference");
  await p.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden" });
  assert(await focused(opener));
});
test("palette Escape works from close button", async (t) => {
  const { p, dialog } = await openPalette(t);
  await p.keyboard.press("Tab");
  assert(await focused(dialog.getByLabel("Close command palette")));
  await p.keyboard.press("Escape");
  await p.waitForTimeout(300);
  assert(!(await dialog.isVisible()));
});

test("palette keeps wrapped selection in view", async (t) => {
  const { dialog, input } = await openPalette(t);
  for (const [key, label] of [
    ["ArrowUp", "Open raw /llms.txt"],
    ["ArrowDown", "Jump to Projects"],
  ]) {
    await input.press(key);
    const row = dialog.getByText(label, { exact: true }).locator("..");
    assert(
      await row.evaluate((el) => {
        const r = el.getBoundingClientRect(),
          s = el.closest(".overflow-y-auto").getBoundingClientRect();
        return r.top >= s.top - 1 && r.bottom <= s.bottom + 1;
      }),
    );
  }
});
test("palette announces keyboard selection including filtered actions", async (t) => {
  const { dialog, input } = await openPalette(t);
  const status = dialog
    .locator("[aria-live=polite]")
    .filter({ hasText: /of \d+/ });
  await input.press("ArrowUp");
  assert.match(await status.textContent(), /Open raw \/llms.txt/);
  await input.fill("copy email");
  assert.match(await status.textContent(), /Ask Brandon.*1 of 2/);
  await input.press("ArrowDown");
  assert.match(await status.textContent(), /Copy email address.*2 of 2/);
});

async function resumeResult(t) {
  const palette = await openPalette(t);
  const { dialog, input } = palette;
  await input.fill("Show me your resume");
  await input.press("Enter");
  const link = dialog.locator('a[href="/resume"]');
  await link.waitFor();
  await link.focus();
  return { ...palette, link };
}
test("palette dismisses and unlocks after resume navigation", async (t) => {
  const { p, dialog, link } = await resumeResult(t);
  await link.press("Enter");
  await p.waitForURL("**/resume", { timeout: 15000 });
  await p.waitForTimeout(350);
  assert(!(await dialog.isVisible()));
  assert.equal(await p.evaluate(() => document.body.style.overflow), "");
});
test("palette Escape on a result clears before closing", async (t) => {
  const { p, dialog, input, link } = await resumeResult(t);
  await link.press("Escape");
  await dialog.getByText("Jump to Projects", { exact: true }).waitFor();
  assert(await focused(input));
  await p.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden" });
});

test("palette survives rapid shortcut reopen and restores the original input", async (t) => {
  const p = await page(t);
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await ready(p);
  const origin = p.getByPlaceholder("Ask me anything…");
  await origin.focus();
  const dialog = p.getByRole("dialog");
  const shortcut = () => p.keyboard.press("Control+k");
  await shortcut();
  await dialog.locator("input").waitFor();
  await p.waitForTimeout(230);
  await shortcut();
  await shortcut();
  await p.waitForTimeout(350);
  assert(await focused(dialog.locator("input")));
  await shortcut();
  await dialog.waitFor({ state: "hidden" });
  assert(await focused(origin));
});
if (process.env.NEXT_PUBLIC_USE_API_ASK === "true")
  test("palette Escape cancels a pending request and restores focus", async (t) => {
    const { p, dialog, opener, input } = await openPalette(t);
    await p.evaluate(() => {
      const original = window.fetch;
      window.fetch = (url, init) =>
        url === "/api/ask"
          ? new Promise((_, reject) => {
              init.signal.addEventListener("abort", () => {
                window.cancelled = true;
                reject(init.signal.reason);
              });
            })
          : original(url, init);
    });
    await input.fill("Describe your projects");
    await input.press("Enter");
    await dialog.getByText("Thinking…", { exact: true }).waitFor();
    await dialog.getByLabel("Close command palette").press("Escape");
    await dialog.waitFor({ state: "hidden" });
    assert(await p.evaluate(() => window.cancelled));
    assert(await focused(opener));
  });
