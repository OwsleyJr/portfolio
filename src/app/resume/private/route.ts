import { renderToBuffer } from "@react-pdf/renderer";
import { isIP } from "node:net";
import { timingSafeEqual } from "node:crypto";
import { ResumePdfDocument } from "../../../components/Resume/ResumePdfDocument";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const headers = {
  "Cache-Control": "private, no-store, max-age=0",
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "same-origin",
  "Content-Security-Policy":
    "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
};
const messages = {
  200: "Your download starts when the password is accepted. The PDF includes your phone number.",
  400: "Invalid submission. Please try again.",
  401: "Incorrect password. Please try again.",
  403: "Open this page directly to download.",
  429: "Too many attempts. Wait a minute before trying again.",
  503: "Private download is temporarily unavailable.",
};
function form(status: keyof typeof messages) {
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Private résumé</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#111418;color:#fafafa;font:1rem/1.5 system-ui,sans-serif}main{width:min(90%,26rem);margin:12vh auto}h1{font-size:1.8rem;letter-spacing:-.04em}p{color:#c3cad2;min-height:3em}label{font-weight:600}input,button{display:block;width:100%;padding:.85rem;border-radius:.6rem;font:inherit}input{margin:.45rem 0 1rem;background:#20252b;color:inherit;border:1px solid #828b98}button{background:#ff997d;color:#17191b;font-weight:700;border:0;cursor:pointer}:focus-visible{outline:3px solid white;outline-offset:4px}
</style></head><body><main><h1>Private résumé</h1><p>${messages[status]}</p>
<form method="post" action="/resume/private"><input type="hidden" name="username" autocomplete="username" value="resume"><label for="password">Password</label><input id="password" name="password" type="password" autocomplete="current-password" required maxlength="256"><button type="submit">Download private résumé</button></form></main></body></html>`,
    {
      status,
      headers: {
        ...headers,
        "Content-Type": "text/html; charset=utf-8",
        ...(status === 429 ? { "Retry-After": "60" } : {}),
      },
    },
  );
}
export function GET() {
  return form(200);
}

// Best effort per warm instance. A strong random password remains essential.
// Update synchronously before any body read or PDF work. The map is ordered
// by last accepted submission so stale entries can be pruned from the front.
const attempts = new Map<string, number[]>();
const maxClients = 1024;
function throttle(request: Request, local: boolean) {
  const ip = local ? "127.0.0.1" : request.headers.get("x-real-ip");
  if (!ip || !isIP(ip)) return 503;
  const now = Date.now();
  const cutoff = now - 60_000;
  const entries = attempts.entries();
  for (let entry = entries.next(); !entry.done; entry = entries.next()) {
    const [client, times] = entry.value;
    if (times[times.length - 1] > cutoff) break;
    attempts.delete(client);
  }
  const recent = (attempts.get(ip) ?? []).filter((time) => time > cutoff);
  if (recent.length >= 5) return 429;
  attempts.delete(ip);
  if (attempts.size >= maxClients) {
    const oldest = attempts.keys().next();
    if (!oldest.done) attempts.delete(oldest.value);
  }
  attempts.set(ip, [...recent, now]);
  return 200;
}

export async function POST(request: Request) {
  const { hostname, search } = new URL(request.url);
  const host = request.headers.get("host") ?? "";
  const local =
    process.env.RESUME_LOCAL_TEST === "1" &&
    /^(localhost|127\.0\.0\.1):\d+$/.test(host) &&
    !process.env.VERCEL &&
    !process.env.VERCEL_ENV &&
    ["localhost", "127.0.0.1"].includes(hostname);
  if (
    !local &&
    (process.env.VERCEL !== "1" ||
      process.env.VERCEL_ENV !== "production" ||
      process.env.NODE_ENV !== "production")
  )
    return form(503);
  const expectedOrigin = local ? `http://${host}` : "https://z3hn.dev";
  if (
    request.headers.get("origin") !== expectedOrigin ||
    request.headers.get("host") !== new URL(expectedOrigin).host
  )
    return form(403);
  const size = Number(request.headers.get("content-length"));
  if (
    search ||
    !Number.isInteger(size) ||
    size < 1 ||
    size > 4096 ||
    request.headers.get("content-type")?.split(";")[0] !==
      "application/x-www-form-urlencoded"
  )
    return form(400);
  const phone = process.env.RESUME_PHONE?.trim();
  const secret = process.env.RESUME_PRIVATE_TOKEN?.trim();
  if (!phone || !secret || secret.length < 20 || secret.length > 256)
    return form(503);
  const status = throttle(request, local);
  if (status !== 200) return form(status);
  try {
    const reader = request.body?.getReader();
    if (!reader) return form(400);
    const bytesIn = new Uint8Array(size);
    let used = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value.byteLength > size - used) {
        await reader.cancel();
        return form(400);
      }
      bytesIn.set(value, used);
      used += value.byteLength;
    }
    if (used !== size) return form(400);
    const values = new URLSearchParams(
      new TextDecoder().decode(bytesIn),
    ).getAll("password");
    if (values.length !== 1) return form(400);
    const supplied = Buffer.from(values[0]);
    const expected = Buffer.from(secret);
    if (
      supplied.length !== expected.length ||
      !timingSafeEqual(supplied, expected)
    )
      return form(401);
    const bytes = await renderToBuffer(ResumePdfDocument({ phone }));
    return new Response(new Uint8Array(bytes), {
      headers: {
        ...headers,
        "Content-Type": "application/pdf",
        "Content-Disposition":
          'attachment; filename="Brandon_Cohen_Resume.pdf"',
      },
    });
  } catch {
    return form(503);
  }
}
