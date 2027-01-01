// Entry copier for the New Year boost-x round.
// Validates the four quote-post links, then mirrors POSTS.json.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "POSTS.json");
const bytes = readFileSync(source);
const data = JSON.parse(bytes.toString("utf8")) as { posts?: unknown };

if (!data || typeof data !== "object" || Array.isArray(data)) {
  throw new Error("POSTS.json should hold one object");
}
const posts = data.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("expected between one and four post links");
}

const ids = new Set<string>();
let handle: string | null = null;
for (const item of posts) {
  if (typeof item !== "string") throw new Error("post links must be strings");
  const parsed = new URL(item);
  const segments = parsed.pathname.split("/").filter(Boolean);
  const hostOk = parsed.hostname === "x.com" || parsed.hostname === "twitter.com";
  const shapeOk =
    segments.length === 3 && segments[1] === "status" && /^\d+$/.test(segments[2]);
  if (
    parsed.protocol !== "https:" ||
    !hostOk ||
    !shapeOk ||
    parsed.search !== "" ||
    parsed.hash !== ""
  ) {
    throw new Error(`not an X status link: ${item}`);
  }
  if (ids.has(segments[2])) throw new Error(`duplicate post id ${segments[2]}`);
  ids.add(segments[2]);
  // Every link in one entry must come from the same X account.
  if (handle === null) handle = segments[0].toLowerCase();
  if (segments[0].toLowerCase() !== handle) {
    throw new Error(`post links mix accounts: ${handle} and ${segments[0]}`);
  }
}

const targetDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(targetDir, { recursive: true });
const target = join(targetDir, "POSTS.json");
writeFileSync(target, bytes);
if (!readFileSync(target).equals(bytes)) {
  throw new Error("output bytes differ from POSTS.json");
}
console.log(`new year boost ready: ${posts.length} posts validated and copied`);
