// Same loopback production build, Chrome and Poppler as the résumé tests.
const test = require("node:test");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const { chromium } = require("playwright-core");
const base = "http://127.0.0.1:3131";

test("public résumé formats agree with Markdown and keep their project selections", async (t) => {
  const browser = await chromium.launch({ channel: "chrome" });
  t.after(() => browser.close());
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.route("**/*", (route) =>
    new URL(route.request().url()).origin === base ? route.continue() : route.abort(),
  );
  const [html, raw, file] = await Promise.all([
    page.goto(base + "/resume"),
    fetch(base + "/llms.txt"),
    fetch(base + "/resume.pdf"),
  ]);
  assert.equal(html.status(), 200);
  assert.equal(raw.status, 200);
  assert.equal(file.status, 200);
  const markdown = await raw.text();
  const pdf = execFileSync("pdftotext", ["-", "-"], {
    input: Buffer.from(await file.arrayBuffer()),
    encoding: "utf8",
  });
  assert.equal(pdf.split("\f").length, 2);
  const resume = await page.locator("body").innerText();
  for (const text of [markdown, resume, pdf]) {
    const normalized = text.replace(/\s+/g, " ");
    assert.ok(normalized.includes(
      "Own consumer-facing web applications at Strike using TypeScript, React, and Next.js, with Playwright for end-to-end testing.",
    ));
    for (const name of ["New York Life", "Arlene Segal Designs", "Fullstack Academy"]) {
      assert.ok(normalized.includes(name), name);
    }
  }
  const skills = markdown.split("## Technical Skills\n\n")[1].split("\n\n")[0]
    .split("\n").flatMap(line => line.split(":** ")[1].split(", "));
  assert.equal(skills.length, 26);
  const htmlSkills = await page.locator("section").filter({ hasText: "01 / Skills" })
    .locator("p").allTextContents();
  assert.deepEqual(htmlSkills.join(", ").replace("PostgreSQL/SQL", "PostgreSQL").split(", "), skills);
  const pdfSkills = pdf.replace(/\s+/g, " ").replace(" Cloud & Platforms ", " · ");
  assert.ok(pdfSkills.includes(skills.join(" · ")));
  const links = await page.locator("section li a").allTextContents();
  assert.deepEqual(links, ["Sheepdog Theatre", "Overseerr", "Sweatdeck"]);
  assert.deepEqual(pdf.match(/^(?:Sheepdog Theatre|Overseerr|Sweatdeck|Home-UI|Portfolio)$/gm),
    ["Sheepdog Theatre", "Overseerr"]);
});
