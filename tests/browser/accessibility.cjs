// Same loopback build, API flag and Chrome setup as reliability.cjs.
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const baseURL = "http://127.0.0.1:3131";
let browser;
before(async () => { browser = await chromium.launch({ channel: "chrome" }); });
after(async () => browser?.close());

async function open(t, width = 320, options = {}) {
  const page = await browser.newPage({
    baseURL, viewport: { width, height: 800 }, hasTouch: width < 768,
    reducedMotion: "reduce", ...options,
  });
  t.after(() => page.close());
  page.setDefaultTimeout(5000);
  await page.route("**/*", route => {
    const url = new URL(route.request().url());
    return url.origin === baseURL && url.pathname !== "/api/ask"
      ? route.continue() : route.abort();
  });
  await page.goto("/");
  if (options.javaScriptEnabled !== false) await page.getByLabel(/Switch to .* mode/).waitFor();
  return page;
}

test("assistant controls are disabled until hydration", async t => {
  const p = await open(t, 320, { javaScriptEnabled: false });
  const input = p.getByPlaceholder("Chat requires JavaScript");
  assert(await input.isVisible());
  assert(await input.isDisabled());
  assert(await input.evaluate(async el => {
    await document.fonts.ready;
    const ctx = document.createElement("canvas").getContext("2d");
    ctx.font = getComputedStyle(el, "::placeholder").font;
    return ctx.measureText(el.placeholder).width <= el.clientWidth;
  }));
  assert(await p.locator("form button").count() > 1);
  assert.equal(await p.locator("section:has(form) :is(button,input):enabled").count(), 0);
  assert(await p.locator('header a[href="/#projects"]').isVisible());
});

test("Ask is in the trigger name and the palette input has a focus ring", async t => {
  const p = await open(t, 1366);
  const trigger = p.locator('header button:has(kbd)');
  assert((await trigger.getAttribute("aria-label")).includes((await trigger.innerText()).replace(/\s+/g, " ")));
  await trigger.press("Enter");
  const input = p.locator("dialog input");
  await input.waitFor();
  assert(await input.evaluate(el => el === document.activeElement &&
    parseFloat(getComputedStyle(el).outlineWidth) >= 2));
});

test("touch controls fit the narrow header and prompt", async t => {
  const p = await open(t);
  for (const selector of ["header button:visible", "form button", "#projects button", "dialog button"]) {
    if (selector === "dialog button") await p.keyboard.press("Control+k");
    const controls = p.locator(selector);
    await controls.first().waitFor();
    const sizes = await controls.evaluateAll(nodes => nodes.map(el => {
      const { width, height } = el.getBoundingClientRect();
      return [width, height];
    }));
    assert(sizes.every(([w, h]) => w >= 40 && h >= 40), JSON.stringify(sizes));
    assert(await p.evaluate(() => document.documentElement.scrollWidth === innerWidth));
  }
});

test("return from Agent content restores focus to Human", async t => {
  const p = await open(t);
  await p.getByRole("button", { name: "Agent", exact: true }).press("Enter");
  await p.getByRole("button", { name: /← Human/ }).press("Enter");
  await p.locator("#projects").waitFor();
  assert.equal(await p.evaluate(() => document.activeElement.tagName === "BUTTON" && document.activeElement.innerText), "Human");
});

test("reverse Tab keeps project cards clear of the sticky header", async t => {
  const p = await open(t, 390);
  const cards = p.locator("#projects a");
  await cards.last().focus();
  for (let i = await cards.count() - 2; i >= 0; i--) {
    await p.keyboard.press("Shift+Tab");
    const card = cards.nth(i);
    assert(await card.evaluate(el => el === document.activeElement));
    const { y } = await card.boundingBox();
    assert(y >= (await p.locator("header").first().boundingBox()).height, `top ${y}`);
  }
});

// Composite translucent surfaces before comparing sRGB relative luminance.
async function contrast(locator, pseudo = null) {
  return locator.evaluate((el, pseudo) => {
    const rgb = color => color.match(/[\d.]+/g).map(Number);
    const over = ([r, g, b, a = 1], bg) => [r, g, b].map((v, i) => v * a + bg[i] * (1 - a));
    const backgrounds = [];
    for (let n = el; n; n = n.parentElement) backgrounds.push(rgb(getComputedStyle(n).backgroundColor));
    const bg = backgrounds.reduceRight((base, layer) => over(layer, base), [255, 255, 255]);
    const fg = over(rgb(getComputedStyle(el, pseudo).color), bg);
    const luminance = rgb => rgb.reduce((sum, value, i) => {
      const c = value / 255;
      return sum + [0.2126, 0.7152, 0.0722][i] * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    }, 0.05);
    const ratio = luminance(fg) / luminance(bg);
    return Math.max(ratio, 1 / ratio);
  }, pseudo);
}

for (const theme of ["light", "dark"]) test(`small text contrast in ${theme}`, async t => {
  const p = await open(t, 1366);
  const toggle = p.getByLabel(`Switch to ${theme} mode`);
  if (await toggle.isVisible()) await toggle.click();
  await p.waitForFunction(dark => document.documentElement.classList.contains("dark") === dark, theme === "dark");
  const ratios = {};
  for (const selector of ["header kbd", "#projects p", "#projects button span:last-child", "#projects button:not([aria-pressed=true]) span:last-child", "form input"]) {
    ratios[selector] = await contrast(p.locator(selector).first(), selector.endsWith("input") ? "::placeholder" : null);
  }
  await p.keyboard.press("Control+k");
  ratios.palette = await contrast(p.locator("dialog p.uppercase").first());
  ratios.placeholder = await contrast(p.locator("dialog input"), "::placeholder");
  await p.keyboard.press("Escape");
  await p.getByRole("button", { name: "Agent", exact: true }).click();
  ratios.line = await contrast(p.locator("pre [aria-hidden]").first());
  assert(Object.values(ratios).every(r => r >= 4.5), JSON.stringify(ratios));
});

if (process.env.NEXT_PUBLIC_USE_API_ASK === "true") {
  const text = "First line. " + "Long answer with more detail. ".repeat(12) + "Done.";
  async function ask(p, palette = false) {
    if (palette) await p.keyboard.press("Control+k");
    const scope = p.locator(palette ? "dialog" : "main");
    const input = scope.locator("input").first();
    await input.fill("Describe your projects");
    await input.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
    await scope.evaluate(root => {
      window.announcements = [];
      new MutationObserver(records => {
        for (const { target } of records) {
          const live = (target.parentElement?.closest('[aria-live=polite],[role=status]') ||
            target.closest?.('[aria-live=polite],[role=status]'));
          if (live && /First|Second/.test(live.textContent)) window.announcements.push(live.textContent);
        }
      }).observe(root, { childList: true, characterData: true, subtree: true });
      const original = window.fetch;
      window.fetch = (url, init) => url === "/api/ask"
        ? new Promise(resolve => {
            window.release = text => resolve(Response.json({
              query: JSON.parse(init.body).query, text, id: "fixture", source: "local",
              toolLabel: "Projects", cards: [], followUps: ["More details"],
            }));
          })
        : original(url, init);
    });
    await input.press("Enter");
    await scope.getByText("Thinking…", { exact: true }).waitFor();
    return async () => {
      await p.evaluate(text => window.release(text), text);
      const prose = scope.locator("p.whitespace-pre-line");
      await prose.filter({ hasText: "Done." }).waitFor();
      assert(await input.evaluate(el => el === document.activeElement));
      return prose;
    };
  }

  for (const [width, height] of [[390, 420], [320, 320]]) {
    test(`show start of hero answer above keyboard at ${width}x${height}`, async t => {
      const p = await open(t, width);
      await p.setViewportSize({ width, height });
      const finish = await ask(p);
      const answer = await finish();
      const { y } = await answer.boundingBox();
      assert(y >= 56 && y + 46 <= height, `answer top ${y}`);
    });
  }

  test("follow-ups also reveal the new answer", async t => {
    const p = await open(t, 320, { viewport: { width: 320, height: 320 } });
    await (await ask(p))();
    await p.getByRole("button", { name: "More details" }).tap();
    await p.getByText("Thinking…", { exact: true }).waitFor();
    await p.evaluate(() => window.release("Second answer"));
    const prose = p.locator("p.whitespace-pre-line").filter({ hasText: "Second answer" });
    const { y } = await prose.boundingBox();
    assert(y >= 56 && y + 23 <= 320, `second answer top ${y}`);
  });

  test("leave scroll alone when reading elsewhere", async t => {
    const p = await open(t, 390);
    const finish = await ask(p);
    const top = () => p.locator("#contact").evaluate(el => el.getBoundingClientRect().top);
    await p.locator("#contact").evaluate(el => el.scrollIntoView());
    const before = await top();
    await finish();
    assert(Math.abs(await top() - before) < 2);
  });

  async function checkAnswer(p, palette, expected, announcements) {
    const root = p.locator(palette ? "dialog" : "main");
    const prose = root.locator("p.whitespace-pre-line");
    await prose.filter({ hasText: expected }).waitFor();
    assert.deepEqual(await p.evaluate(() => window.announcements), announcements);
    const cdp = await p.context().newCDPSession(p);
    const { nodes } = await cdp.send("Accessibility.getFullAXTree");
    const copies = nodes.filter(n => n.role.value === "StaticText" && n.name?.value === expected);
    assert.equal(copies.length, 1);
    const status = nodes.find(n => n.nodeId === copies[0].parentId);
    assert.equal(status.role.value, "status");
    assert(status.properties.some(x => x.name === "live" && x.value.value === "polite"));
    assert(status.properties.some(x => x.name === "atomic" && x.value.value === true));
    // Match the AX parent to the actual painted paragraph, not an offscreen copy.
    const { object } = await cdp.send("DOM.resolveNode", { backendNodeId: status.backendDOMNodeId });
    const { result } = await cdp.send("Runtime.callFunctionOn", {
      objectId: object.objectId,
      functionDeclaration: `function () {
        const prose = this.closest("p.whitespace-pre-line");
        const prompt = prose?.previousElementSibling;
        return Boolean(prompt && /Prompt:|Back to commands/.test(prompt.innerText) &&
          this.getBoundingClientRect().width > 20 && this.getBoundingClientRect().height > 10 &&
          prose.innerText === this.textContent);
      }`,
    });
    assert.equal(result.value, true, "AX answer must be visible in place after the prompt or command header");
    assert.equal(await root.getByText(expected, { exact: true }).count(), 1);
    if (expected !== text) assert(!nodes.some(n => n.name?.value === text));
    await cdp.detach();
  }

  for (const palette of [false, true]) for (const reducedMotion of ["no-preference", "reduce"]) {
    test(`announce only completed text in place, palette=${palette}, motion=${reducedMotion}`, async t => {
      const p = await open(t, 390, { reducedMotion });
      const finish = await ask(p, palette);
      await finish();
      await checkAnswer(p, palette, text, [text]);
      await p.getByRole("button", { name: "More details" }).click();
      await p.getByText("Thinking…", { exact: true }).waitFor();
      const next = "Second answer with fresh details.";
      await p.evaluate(value => window.release(value), next);
      await checkAnswer(p, palette, next, [text, next]);
    });
  }

  test("pinch zoom does not collapse the palette", async t => {
    const p = await open(t, 390, { isMobile: true });
    await p.keyboard.press("Control+k");
    const panel = p.locator('dialog [class*="max-w-xl"]');
    const before = await panel.boundingBox();
    const cdp = await p.context().newCDPSession(p);
    await cdp.send("Emulation.setPageScaleFactor", { pageScaleFactor: 3 });
    await p.waitForFunction(() => visualViewport.scale > 2);
    await p.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    assert.equal((await panel.boundingBox()).height, before.height);
  });

  for (const offset of [0, 80]) for (const palette of [false, true]) test(`short visual viewport, palette=${palette}, offset=${offset}`, async t => {
    const p = await open(t, 320);
    const finish = await ask(p, palette);
    await p.evaluate(offset => {
      Object.defineProperty(visualViewport, "height", { value: 320 });
      Object.defineProperty(visualViewport, "offsetTop", { value: offset });
      visualViewport.dispatchEvent(new Event("resize"));
    }, offset);
    const prose = await finish();
    const { y } = await prose.boundingBox();
    assert(y >= offset + 56 && y + 46 <= offset + 320, `answer top ${y}`);
    if (palette) {
      const box = await p.locator('dialog [class*="max-w-xl"]').boundingBox();
      assert(box.y >= offset && box.y + box.height <= offset + 320, `palette bottom ${box.y + box.height}`);
    }
  });
}

test("home stays under 180 KiB of initial compressed JS with the palette ready", async t => {
  const p = await open(t, 1366);
  const bytes = await p.evaluate(() => performance.getEntriesByType("resource")
    .filter(entry => new URL(entry.name).pathname.startsWith("/_next/static/chunks/") &&
      new URL(entry.name).pathname.endsWith(".js"))
    .reduce((total, entry) => total + entry.encodedBodySize, 0));
  assert(bytes > 0 && bytes < 180 * 1024, `Initial JS: ${bytes} bytes`);

  const scripts = [];
  p.on("request", request => {
    if (request.resourceType() === "script") scripts.push(request.url());
  });
  await p.keyboard.press("Control+k");
  await p.locator("dialog[open] input:focus").waitFor();
  await p.keyboard.press("Escape");
  await p.locator("dialog[open]").waitFor({ state: "detached" });
  await p.getByRole("button", { name: "Agent", exact: true }).click();
  await p.getByRole("heading", { name: "Machine-readable profile" }).waitFor();
  assert.deepEqual(scripts, []);
});
