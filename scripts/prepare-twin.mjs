import { createHash } from "node:crypto";
import { isDeepStrictEqual } from "node:util";

// Reviewed together. Never load code, README files or evaluations from the private repo.
const ref = "10905ca4ffc7dbafff80d53b8fb04bc495ee22b7";
const digest =
  "f14f436c4f4d550c4f5178d4a043b40441ec261621d84b731b32a22551750857";
const base = "https://api.github.com/repos/OwsleyJr/portfolio-twin/contents/";
export async function loadTwin(env, request = fetch) {
  const { TWIN_MODE: mode, TWIN_TOKEN: token, VERCEL_ENV: stage } = env;
  if ((mode === undefined || mode === "public") && token === undefined)
    return "";
  if (
    mode !== "required" ||
    !token?.trim() ||
    ((stage !== undefined || env.VERCEL === "1") && stage !== "production")
  ) {
    throw new Error("Invalid twin build configuration");
  }
  try {
    const signal = AbortSignal.timeout(45000);
    async function read(path) {
      const res = await request(`${base}${path}?ref=${ref}`, {
        headers: {
          Accept: "application/vnd.github.raw+json",
          Authorization: `Bearer ${token.trim()}`,
        },
        signal,
        redirect: "error",
        cache: "no-store",
      });
      if (res.status !== 200 || !res.body) throw Error();
      const chunks = [];
      let size = 0;
      for await (const part of res.body) {
        size += part.length;
        if (size > 16384) throw Error();
        chunks.push(part);
      }
      return new TextDecoder("utf-8", { fatal: true }).decode(
        Buffer.concat(chunks),
      );
    }
    const manifest = await read("manifest.json");
    const snapshot = await assemble(manifest, read);
    if (snapshot.digest !== digest) throw Error();
    return snapshot.body;
  } catch {
    throw new Error("Unable to prepare pinned twin");
  }
}

const topics =
  "identity background career engineering artificial-intelligence bitcoin projects homelab interests travel professional-inquiries".split(
    " ",
  );
const roles = ["boundaries", "communication", "humor", "examples"];
const knowledge = topics.map((id) => `knowledge/${id}.md`);
const personality = Object.fromEntries(
  roles.map((id) => [id, `personality/${id}.md`]),
);
const expected = {
  version: "1.0.0",
  language: "en",
  subject: "Brandon Cohen",
  knowledge,
  personality,
};

// Fixed order mirrors the offline evaluation suite. Never use remote paths for reads.
export async function assemble(manifest, read) {
  if (!isDeepStrictEqual(JSON.parse(manifest), expected))
    throw Error("Unexpected manifest");
  const texts = [manifest],
    sections = [];
  for (const path of [...Object.values(personality), ...knowledge]) {
    const raw = await read(path);
    const match =
      /^---\nid: ([a-z-]+)\nclassification: [a-z-]+\nreview: [a-z-]+\n---\n(# [^\n]+\n[\s\S]*)$/.exec(
        raw,
      );
    if (
      !match ||
      !path.endsWith(`/${match[1]}.md`) ||
      !match[2].split("\n").some((line) => /^[^#\s].*[a-z]/i.test(line))
    )
      throw Error("Invalid entry");
    texts.push(raw);
    sections.push(match[2].trim());
  }
  return {
    digest: createHash("sha256").update(JSON.stringify(texts)).digest("hex"),
    body: sections.join("\n\n"),
  };
}
