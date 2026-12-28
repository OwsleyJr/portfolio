import { existsSync, readFileSync, readdirSync, lstatSync } from "node:fs";
import { join } from "node:path";

// A build-time regression guard, not a substitute for reviewing what the API returns.
export function checkOutput(body, root = process.cwd()) {
  const route = join(root, ".next/server/app/api/ask/route.js");
  const compiled = readFileSync(route, "utf8");
  if (
    !body ||
    !(
      compiled.includes(JSON.stringify(body).slice(1, -1)) ||
      compiled.includes(body)
    )
  ) {
    throw Error("Required profile missing from compiled ask route");
  }
  // Plain text spans survive JSON and HTML escaping. Exclude short common phrases.
  const spans = body.match(/[A-Za-z0-9 ,.-]{48}/g);
  if (!spans?.length) throw Error("No exposure markers");
  function scan(dir) {
    if (!lstatSync(dir).isDirectory()) throw Error("Unsafe output directory");
    for (const item of readdirSync(dir, { withFileTypes: true })) {
      const file = join(dir, item.name);
      if (item.isDirectory()) {
        scan(file);
        continue;
      }
      if (!item.isFile()) throw Error("Unsafe output file");
      if (file === route) continue;
      const data = readFileSync(file, "utf8");
      if (spans.some((s) => data.includes(s)))
        throw Error("Possible profile exposure outside ask route");
    }
  }
  scan(join(root, ".next/static"));
  scan(join(root, ".next/server"));
  if (existsSync(join(root, "public"))) scan(join(root, "public"));
}
