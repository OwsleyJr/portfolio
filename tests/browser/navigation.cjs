// Same loopback build and Chrome setup as reliability.cjs.
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const baseURL = "http://127.0.0.1:3131";
let browser;
before(async () => { browser = await chromium.launch({ channel: "chrome" }); });
after(async () => browser?.close());

async function open(t, path, width = 1366, options = {}) {
  const p = await browser.newPage({
    baseURL, viewport: { width, height: 800 }, hasTouch: width <= 768,
    permissions: ["clipboard-read", "clipboard-write"], ...options,
  });
  t.after(() => p.close());
  const errors = [];
  p.on("pageerror", e => errors.push(e.message));
  p.on("console", msg => { if (msg.type() === "error") errors.push(msg.text()); });
  t.after(() => assert.deepEqual(errors, []));
  p.setDefaultTimeout(5000);
  await p.route("**/*", r => new URL(r.request().url()).origin === baseURL ? r.continue() : r.abort());
  // Vercel hosts this script only on deployed builds.
  await p.route("**/_vercel/speed-insights/script.js", r => r.fulfill({ status: 204 }));
  assert.equal((await p.goto(path)).status(), 200);
  if (options.javaScriptEnabled !== false) await p.locator('header button:visible').first().waitFor();
  return p;
}

const mode = (p, name) => p.locator("header").getByRole("button", { name, exact: true });
async function agent(p) {
  await p.waitForURL(baseURL + "/?view=agent");
  await p.getByRole("heading", { name: "Machine-readable profile" }).waitFor();
  assert.equal(await mode(p, "Agent").getAttribute("aria-pressed"), "true");
}

test("view controls navigate from résumé and follow browser history", async t => {
  const p = await open(t, "/resume");
  await mode(p, "Agent").click();
  await agent(p);
  await mode(p, "Human").click();
  await p.waitForURL(baseURL + "/");
  await p.locator("#projects").waitFor();
  await p.goBack();
  await agent(p);
  await p.goBack();
  await p.waitForURL(baseURL + "/resume");
  await mode(p, "Human").click();
  await p.locator("#projects").waitFor();
  assert.equal(p.url(), baseURL + "/");
});

for (const width of [320, 390, 768, 1366]) {
  test(`primary links, keyboard and section landing at ${width}`, async t => {
    const p = await open(t, "/?view=agent", width, { isMobile: width <= 768 });
    await agent(p);
    const menu = mode(p, "z3hn.dev navigation menu");
    const links = p.locator("header nav a:visible");
    const mobile = width < 768;
    const toggle = async () => { if (mobile) await menu.tap(); };
    assert.equal(await menu.isVisible(), mobile);
    if (!mobile) {
      assert.equal(await p.locator('header a[aria-label="z3hn.dev"]:visible').getAttribute("href"), "/");
    }
    if (mobile) {
      assert.equal(await menu.textContent(), "z3hn.dev");
      await menu.press("Enter");
      assert.equal(await menu.getAttribute("aria-expanded"), "true");
      await p.keyboard.press("Tab");
      assert(await links.first().evaluate(el => el === document.activeElement));
      await p.keyboard.press("Escape");
      assert(await menu.evaluate(el => el === document.activeElement));
      assert.equal(await links.count(), 0);
      await toggle();
      await p.touchscreen.tap(5, 410);
      assert.equal(await menu.getAttribute("aria-expanded"), "false");
    }
    for (const start of ["/?view=agent", "/resume"]) {
      for (const id of ["projects", "focus", "contact"]) {
        await p.goto(start);
        if (start === "/resume") await mode(p, "Agent").waitFor();
        else await agent(p);
        await toggle();
        const sections = ["Projects", "Focus", "Contact"];
        assert.deepEqual(await links.allTextContents(),
          mobile ? ["Home", ...sections] : [...sections, "Résumé"]);
        assert(await p.evaluate(() => document.documentElement.scrollWidth === innerWidth &&
          [...document.querySelectorAll("header a, header button")].every(el => {
            const rect = el.getBoundingClientRect();
            return rect.left >= 0 && rect.right <= innerWidth;
          })));
        const link = p.locator(`header nav a:visible[href='/#${id}']`);
        if (id === "focus") await link.press("Enter");
        else if (width <= 768) await link.tap();
        else await link.click();
        await p.waitForURL(baseURL + "/#" + id);
        await p.waitForFunction(id => {
          const top = document.getElementById(id)?.getBoundingClientRect().top;
          return top >= 55 && top < innerHeight - 100;
        }, id);
        assert.equal(await mode(p, "Human").getAttribute("aria-pressed"), "true");
        if (mobile) assert.equal(await links.count(), 0);
      }
    }
    if (!mobile) {
      await links.last().click();
      await p.waitForURL(baseURL + "/resume");
      await p.waitForFunction(() => document.activeElement?.closest("main"));
    }
  });
}

const site = "https://z3hn.dev";
const resume = site + "/resume";
const crawler = { javaScriptEnabled: false, userAgent: "Twitterbot/1.0" };

test("crawler gets résumé-specific metadata and a working share image", async t => {
  const p = await open(t, "/resume", 390, crawler);
  const meta = key => p.locator(`head meta[name="${key}"], head meta[property="${key}"]`).getAttribute("content");
  assert.equal(await p.locator('head link[rel="canonical"]').getAttribute("href"), resume);
  const description = await meta("description");
  assert.match(description, /Software Engineer at Strike/);
  assert.doesNotMatch(description, /Senior/);
  for (const prefix of ["og", "twitter"]) {
    assert.equal(await meta(prefix + ":url"), resume);
    assert.equal(await meta(prefix + ":title"), "Résumé | Brandon Cohen");
    assert.equal(await meta(prefix + ":description"), description);
    const image = new URL(await meta(prefix + ":image"));
    assert.equal(image.origin, site);
    assert.equal(image.pathname, "/opengraph-image");
    const r = await fetch(baseURL + image.pathname + image.search);
    assert.equal(r.status, 200);
    assert.equal(Buffer.from(await r.arrayBuffer()).toString("ascii", 1, 4), "PNG");
  }
});

test("public profile uses only public identity and current role", async t => {
  const p = await open(t, "/", 320, crawler);
  const scripts = p.locator('script[type="application/ld+json"]');
  assert.equal(await scripts.count(), 1);
  const profile = JSON.parse(await scripts.textContent());
  assert.equal(profile["@context"], "https://schema.org");
  assert.equal(profile["@type"], "ProfilePage");
  assert.equal(profile.url, site);
  assert.deepEqual(profile.mainEntity, {
    "@type": "Person", name: "Brandon Cohen", alternateName: "z3hn", url: site,
    jobTitle: "Software Engineer", worksFor: { "@type": "Organization", name: "Strike" },
    sameAs: ["https://github.com/OwsleyJr", "https://www.linkedin.com/in/cohbrandon/"],
  });
});

test("sitemap includes only public destinations and no invented dates", async () => {
  const xml = await (await fetch(baseURL + "/sitemap.xml")).text();
  assert.doesNotMatch(xml, /<lastmod>/);
  assert.deepEqual([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]).sort(),
    [site, site + "/llms.txt", resume]);
});

test("Agent links and clipboard match public Markdown", async t => {
  const p = await open(t, "/?view=agent", 320);
  await agent(p);
  const text = await (await fetch(baseURL + "/llms.txt")).text();
  assert.doesNotMatch(text, /\/private|telephone:/i);
  const section = text.split("## Canonical Links")[1].trim().split("\n");
  const urls = section.map(line => line.match(/^- \[[^\]]+\]\((https:\/\/[^)]+)\)$/)?.[1]);
  assert.deepEqual(urls.sort(), [site, site + "/?view=agent", site + "/llms.txt", resume]);
  for (const url of urls) assert.equal(await p.locator(`code a[href="${url}"]`).count(), 1);
  await p.getByRole("button", { name: "Copy Markdown" }).tap();
  await p.getByText("Copied", { exact: true }).first().waitFor();
  assert.equal(await p.evaluate(() => navigator.clipboard.readText()), text);
});

for (const width of [320, 390, 768, 1366]) {
  test(`native links work without scripts at ${width}`, async t => {
    const mobile = width < 768;
    const p = await open(t, mobile ? "/resume" : "/", width, { javaScriptEnabled: false });
    const nav = p.getByRole("navigation", { name: "Primary" });
    for (const href of [mobile ? "/#focus" : "/resume", "/#projects"]) {
      const sections = ["Projects", "Focus", "Contact"];
      assert.deepEqual(await nav.locator("a:visible").allTextContents(),
        mobile ? sections : [...sections, "Résumé"]);
      assert(await p.locator('header a[href="/"]').first().isVisible());
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width);
      await nav.locator(`a[href="${href}"]`).click();
      await p.waitForURL(baseURL + href);
    }
    await p.locator("#projects").waitFor();
  });
}

test("reselecting Human leaves the current section, scroll and history alone", async t => {
  const p = await open(t, "/#projects", 390, { reducedMotion: "reduce" });
  await p.waitForFunction(() => document.querySelector("#projects").getBoundingClientRect().top < 100);
  await p.evaluate(() => window.scrollBy({ top: 120, behavior: "instant" }));
  const snapshot = () => p.evaluate(() => [location.href, scrollY, history.length]);
  const before = await snapshot();
  await mode(p, "Human").click();
  await p.waitForTimeout(300);
  assert.deepEqual(await snapshot(), before);
});

test("home mode changes preserve other query values and the section through Back", async t => {
  const human = "/?ref=a&ref=b#projects";
  const markdown = "/?ref=a&ref=b&view=agent#projects";
  const p = await open(t, human);
  await p.waitForFunction(() => document.querySelector("#projects").getBoundingClientRect().top < 100);
  await mode(p, "Agent").click();
  await p.getByRole("heading", { name: "Machine-readable profile" }).waitFor();
  assert.equal(p.url(), baseURL + markdown);
  await p.waitForFunction(() => {
    const heading = document.querySelector("main h1").getBoundingClientRect();
    return heading.top >= 56 && heading.bottom < innerHeight;
  });
  await mode(p, "Human").click();
  await p.locator("#projects").waitFor();
  assert.equal(p.url(), baseURL + human);
  await p.waitForFunction(() => Math.abs(document.querySelector("#projects").getBoundingClientRect().top - 80) < 10);
  await p.goBack();
  await p.getByRole("heading", { name: "Machine-readable profile" }).waitFor();
  assert.equal(p.url(), baseURL + markdown);
  await p.goBack();
  await p.locator("#projects").waitFor();
  assert.equal(p.url(), baseURL + human);
});

for (const start of ["/resume?ref=discard#intro", "/?view=agent"]) {
  test(`palette navigates from ${start} without leaking route parameters`, async t => {
    const p = await open(t, start);
    if (start.includes("agent")) await agent(p);
    const run = async name => {
      await p.keyboard.press("Control+k");
      const dialog = p.getByRole("dialog");
      await dialog.getByText(name, { exact: true }).click();
      await dialog.waitFor({ state: "hidden" });
    };
    await run("Jump to Focus");
    await p.waitForURL(baseURL + "/#focus");
    await p.waitForFunction(() => Math.abs(document.querySelector("#focus")?.getBoundingClientRect().top - 80) < 10);
    await p.goBack();
    await p.waitForURL(baseURL + start);
    if (start.includes("agent")) {
      await agent(p);
      await run("Switch to Human view");
      await p.waitForURL(baseURL + "/");
      await p.locator("#projects").waitFor();
    } else {
      await run("Switch to Agent view (llms.txt)");
      await agent(p);
    }
  });
}

for (const reducedMotion of ["no-preference", "reduce"]) {
  test(`mobile section taps settle at the same offset on first and repeat visits (${reducedMotion})`, { timeout: 20000 }, async t => {
    const p = await open(t, "/", 390, { isMobile: true, reducedMotion });
    const menu = mode(p, "z3hn.dev navigation menu");
    for (const id of ["focus", "projects", "contact"]) {
      const land = async () => {
        await menu.tap();
        await p.locator(`header nav a[href="/#${id}"]`).tap();
        await p.waitForURL(baseURL + "/#" + id);
        await p.waitForFunction(id => document.activeElement?.id === id, id);
        assert.equal(await menu.getAttribute("aria-expanded"), "false");
        // A smooth scroll can pass through the right position on its way past it.
        return p.locator(`#${id}`).evaluate(async section => {
          let last = scrollY, since = performance.now();
          while (performance.now() - since < 150) {
            await new Promise(requestAnimationFrame);
            if (last !== scrollY) {
              last = scrollY;
              since = performance.now();
            }
          }
          const top = section.getBoundingClientRect().top;
          const margin = parseFloat(getComputedStyle(section).scrollMarginTop);
          const maxScroll = document.documentElement.scrollHeight - innerHeight;
          return {
            top, expected: Math.max(margin, top + scrollY - maxScroll),
            heading: section.querySelector("h2").getBoundingClientRect().top,
            header: document.querySelector("header").getBoundingClientRect().bottom,
          };
        });
      };
      const first = await land(), repeat = await land();
      for (const { top, expected, heading, header } of [first, repeat]) {
        assert(Math.abs(top - expected) <= 1, `${id} settled at ${top}, expected ${expected}`);
        assert(top >= header && heading >= header && heading < p.viewportSize().height);
      }
      assert(Math.abs(first.heading - repeat.heading) <= 1);
    }
  });
}

test("keyboard navigation moves focus from the closing menu to its destination", async t => {
  const p = await open(t, "/?view=agent", 390, { reducedMotion: "reduce" });
  await agent(p);
  for (const path of ["/#projects", "/#focus", "/#contact"]) {
    if (path === "/#contact") await p.goto("/resume");
    const menu = mode(p, "z3hn.dev navigation menu");
    await menu.press("Enter");
    await p.locator(`header nav a[href="${path}"]`).press("Enter");
    await p.waitForURL(baseURL + path);
    assert.equal(await menu.getAttribute("aria-expanded"), "false");
    const target = path.slice(1);
    await p.waitForFunction(selector => document.activeElement?.closest(selector), target);
  }
});

for (const width of [320, 390]) {
  test(`mobile wordmark opens a left-aligned menu with Home at ${width}`, async t => {
    const p = await open(t, "/?view=agent", width, { isMobile: true });
    const header = p.locator("header").first();
    const menu = mode(p, "z3hn.dev navigation menu");
    for (const path of ["/?view=agent", "/resume"]) {
      if (path === "/resume") await p.goto(path);
      else await agent(p);
      await menu.waitFor();
      const buttons = header.locator("button:visible");
      assert.equal(await buttons.count(), 5);
      const row = await buttons.evaluateAll(nodes => nodes.map(el => {
        const { left, right, top, height, width } = el.getBoundingClientRect();
        return { left, right, center: top + height / 2, height, width,
          border: getComputedStyle(el).borderWidth };
      }));
      assert(row.every((r, i) => r.right <= width && Math.abs(r.center - row[0].center) < 1 &&
        (!i || r.left >= row[i - 1].right)));
      assert(row.every(r => r.height >= 36));
      assert(row.slice(-2).every(r => r.height >= 40 && r.width >= 40 && r.border === "0px"));
      await menu.tap();
      const home = header.getByRole("link", { name: "Home", exact: true });
      assert.equal((await header.locator("#primary-links").boundingBox()).x, row[0].left);
      await home.tap();
      await p.waitForURL(baseURL + "/");
      await p.locator("#projects").waitFor();
      assert.equal(await menu.getAttribute("aria-expanded"), "false");
    }
  });
}

for (const first of ["Agent", "Human"]) {
  test(`homepage switches to ${first} without waiting for server components`, async t => {
    const p = await open(t, first === "Agent" ? "/" : "/?view=agent");
    if (first === "Human") await agent(p);
    const requests = [];
    let release;
    const gate = new Promise(resolve => { release = resolve; });
    await p.route("**/*", async route => {
      const request = route.request();
      const url = new URL(request.url());
      if (url.pathname === "/" && (request.headers().rsc === "1" || url.searchParams.has("_rsc"))) {
        requests.push(url.searchParams.get("view") || "human");
        await gate;
      }
      await route.fallback();
    });
    try {
      for (const name of [first, first === "Agent" ? "Human" : "Agent"]) {
        await mode(p, name).click();
        // A stalled Flight response must not block either the button or the content.
        const switched = await p.waitForFunction(name => {
          const active = document.querySelector('header button[aria-pressed="true"]');
          const target = name === "Agent" ? "Machine-readable profile" : "Brandon";
          return active?.textContent.trim() === name && document.querySelector("main h1")?.textContent.includes(target);
        }, name, { timeout: 1500 }).catch(() => null);
        assert(switched, `blocked switching to ${name}; held RSC: ${requests.join(", ")}`);
        assert.equal(p.url(), baseURL + (name === "Agent" ? "/?view=agent" : "/"));
      }
      assert.deepEqual(requests, []);
    } finally {
      release();
    }
  });
}

test("rapid switches keep focus, history and content in sync", async t => {
  const p = await open(t, "/", 390);
  await p.evaluate(() => window.scrollTo({ top: 1200, behavior: "instant" }));
  await mode(p, "Agent").press("Enter");
  await agent(p);
  assert(await mode(p, "Agent").evaluate(el => el === document.activeElement));
  await p.waitForFunction(() => scrollY === 0);
  await p.evaluate(() => {
    const [human, agent] = document.querySelectorAll("header button[aria-pressed]");
    human.click();
    agent.click();
    human.click();
  });
  await p.locator("#projects").waitFor();
  assert.equal(p.url(), baseURL + "/");
  await p.goBack();
  await agent(p);
  await p.goForward();
  await p.locator("#projects").waitFor();
  assert.equal(p.url(), baseURL + "/");
  assert.equal(await mode(p, "Human").getAttribute("aria-pressed"), "true");
});

for (const width of [320, 390, 767, 768, 1366]) {
  test(`compact view toggle paint and hit area at ${width}`, async t => {
    const mobile = width < 768;
    const p = await open(t, "/", width, {
      isMobile: mobile, hasTouch: mobile, reducedMotion: "reduce",
    });
    const group = p.getByRole("group", { name: "View mode" });
    assert.equal((await group.boundingBox()).height, 30);
    const row = await p.locator("header :is(a, button):visible").evaluateAll(nodes =>
      nodes.map(el => el.getBoundingClientRect()).sort((a, b) => a.left - b.left));
    assert(row.every((r, i) => r.left >= 0 && r.right <= width && (!i || row[i - 1].right <= r.left)));
    assert(await p.evaluate(() => document.documentElement.scrollWidth === innerWidth));

    for (const name of ["Human", "Agent"]) {
      const button = mode(p, name);
      await button.press("Enter");
      assert.equal(await button.getAttribute("aria-pressed"), "true");
      assert(await button.evaluate(el => el === document.activeElement &&
        el.matches(":focus-visible") && parseFloat(getComputedStyle(el).outlineWidth) >= 2));
      const paint = await button.evaluate(el => {
        const hit = el.getBoundingClientRect();
        const face = [el, ...el.children].find(node =>
          getComputedStyle(node).backgroundColor !== "rgba(0, 0, 0, 0)");
        const rect = face.getBoundingClientRect();
        return [hit.height, rect.height, rect.top - hit.top, hit.bottom - rect.bottom];
      });
      assert.deepEqual(paint, mobile ? [44, 24, 10, 10] : [24, 24, 0, 0]);
    }

    if (mobile) {
      // Tap inside the transparent bands, outside the painted face of each segment.
      for (const edge of [2, -2]) for (const name of ["Human", "Agent"]) {
        const button = mode(p, name);
        const box = await button.boundingBox();
        await p.touchscreen.tap(box.x + box.width / 2, box.y + (edge > 0 ? edge : box.height + edge));
        assert.equal(await button.getAttribute("aria-pressed"), "true");
        assert.match(await p.locator("main h1").innerText(), name === "Agent" ? /Machine-readable/ : /Brandon/);
      }
    }
  });
}
