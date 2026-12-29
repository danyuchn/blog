/**
 * Content validator — blocking CI gate for src/data/blog.
 *
 * Enforces the machine-checkable rules from .claude/specs/:
 *   article-spec.md     — filename parity, slug, explicit frontmatter, past pubDatetime, image refs
 *   tags.md             — controlled tag vocabulary (parsed from the allowlist markers)
 *   micro-notes-spec.md — zh/en entry alignment, live-file cap
 * Also guards the byte-identity of .claude/content-workflow.md vs .codex/content-workflow.md.
 *
 * Usage: npm run check:content   (exit 1 on any error; warnings never block)
 *        node scripts/validate-content.mjs --blog-dir <dir>   (run against a fixture tree with {zh,en}/ subdirs)
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parse as parseYaml } from "yaml";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const blogDirArg = process.argv.indexOf("--blog-dir");
const BLOG = blogDirArg > -1 ? path.resolve(process.argv[blogDirArg + 1]) : path.join(ROOT, "src/data/blog");
const LANGS = ["zh", "en"];
const MICRO_NOTES = [
  "ai-micro-notes.md",
  "ai-micro-notes-2026-archive.md",
  "ai-micro-notes-2025.md",
];
const MICRO_LIVE_CAP = 35;
const REQUIRED_EXPLICIT = ["author", "pubDatetime", "title", "slug", "featured", "draft", "description"];

const errors = [];
const warnings = [];
const err = (file, msg) => errors.push(`${file}: ${msg}`);
const warn = (file, msg) => warnings.push(`${file}: ${msg}`);

// --- tag allowlist from .claude/specs/tags.md ---
function loadAllowlist() {
  const specPath = path.join(ROOT, ".claude/specs/tags.md");
  const text = fs.readFileSync(specPath, "utf-8");
  const m = text.match(/<!-- tag-allowlist:start -->([\s\S]*?)<!-- tag-allowlist:end -->/);
  if (!m) {
    err(".claude/specs/tags.md", "tag-allowlist markers not found — format contract broken");
    return new Set();
  }
  const tags = new Set();
  for (const line of m[1].split("\n")) {
    const t = line.match(/^- `([a-z0-9-]+)`/);
    if (t) tags.add(t[1]);
  }
  if (tags.size === 0) err(".claude/specs/tags.md", "allowlist section parsed to zero tags");
  return tags;
}

function splitFrontmatter(raw, file) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) {
    err(file, "no frontmatter block found");
    return null;
  }
  let data;
  try {
    data = parseYaml(m[1]);
  } catch (e) {
    err(file, `frontmatter YAML parse error: ${e.message.split("\n")[0]}`);
    return null;
  }
  return { data, body: raw.slice(m[0].length) };
}

const allowlist = loadAllowlist();
const now = new Date();
const files = {};
for (const lang of LANGS) {
  files[lang] = fs
    .readdirSync(path.join(BLOG, lang))
    .filter(f => f.endsWith(".md") && !f.startsWith("_"))
    .sort();
}

// 1. zh/en filename parity (translation pairing depends on identical filenames)
for (const [a, b] of [["zh", "en"], ["en", "zh"]]) {
  const other = new Set(files[b]);
  for (const f of files[a]) {
    if (!other.has(f)) err(`${a}/${f}`, `no ${b}/${f} counterpart — translation link will break`);
  }
}

// 2. per-file frontmatter + image refs
const microEntryCounts = {};
const bodies = {}; // "lang/basename" -> body, for the internal-link pass below
const stubs = {}; // "lang/basename" -> canonical slug it was merged into
const archived = new Set(); // "lang/basename" of posts with archived: true (hidden from lists)
for (const lang of LANGS) {
  for (const fn of files[lang]) {
    const rel = `src/data/blog/${lang}/${fn}`;
    const parsed = splitFrontmatter(fs.readFileSync(path.join(BLOG, lang, fn), "utf-8"), rel);
    if (!parsed) continue;
    const { data, body } = parsed;
    const basename = fn.replace(/\.md$/, "");

    for (const field of REQUIRED_EXPLICIT) {
      if (!(field in data) || data[field] === null || data[field] === "") {
        err(rel, `missing explicit frontmatter field "${field}" (see .claude/specs/article-spec.md)`);
      }
    }
    if (data.slug && data.slug !== `${lang}/${basename}`) {
      err(rel, `slug "${data.slug}" must be "${lang}/${basename}"`);
    }
    if (data.pubDatetime) {
      const d = data.pubDatetime instanceof Date ? data.pubDatetime : new Date(data.pubDatetime);
      if (Number.isNaN(d.getTime())) {
        err(rel, `unparseable pubDatetime "${data.pubDatetime}"`);
      } else if (d > now) {
        err(rel, `pubDatetime ${d.toISOString()} is in the future — post gets silently filtered by postFilter.ts`);
      }
    }
    const tags = Array.isArray(data.tags) ? data.tags : [];
    for (const t of tags) {
      if (!allowlist.has(String(t))) {
        err(rel, `tag "${t}" not in .claude/specs/tags.md allowlist (add it there first, or pick an existing tag)`);
      }
    }
    if (tags.length < 2 || tags.length > 3) warn(rel, `${tags.length} tags (convention: 2–3)`);

    // image references must resolve to files under public/
    const refs = [...body.matchAll(/\]\((\/blog\/assets\/[^)\s]+)\)/g), ...body.matchAll(/src="(\/blog\/assets\/[^"]+)"/g)];
    for (const r of refs) {
      const publicPath = path.join(ROOT, "public", r[1].replace(/^\/blog\//, ""));
      if (!fs.existsSync(publicPath)) err(rel, `image reference ${r[1]} has no file at public/${r[1].replace(/^\/blog\//, "")}`);
    }

    // splice markers in headings: material merged into an existing post must be woven in,
    // not bolted on as "## 併入：…" (2026-10-26 cleanup of 80 zh + 77 en posts)
    if (!MICRO_NOTES.includes(fn)) {
      for (const m of body.matchAll(/^##+\s*((?:併入|補記|補充|附帶一條|追記|Merged in|Postscript|Addendum|P\.S\.)\s*[：:].*)$/gim)) {
        err(rel, `heading "${m[1].trim()}" is a splice marker — weave the material into the post (see "併入既有文章" in .claude/specs/article-spec.md)`);
      }
    }

    if (MICRO_NOTES.includes(fn)) {
      microEntryCounts[`${lang}/${fn}`] = (body.match(/^\*\*.+\*\*\s*$/gm) ?? []).length;
    }

    // merge stubs (see .claude/specs/article-spec.md): canonicalURL + a single "merged into" line
    bodies[`${lang}/${basename}`] = body;
    if (data.archived === true) archived.add(`${lang}/${basename}`);
    if (data.canonicalURL && /已經併入|has been merged into/.test(body)) {
      const target = String(data.canonicalURL).match(/\/posts\/(zh|en)\/([a-z0-9-]+)/);
      stubs[`${lang}/${basename}`] = target ? `${target[1]}/${target[2]}` : null;
    }
  }
}

// 3. micro-notes: zh/en entry alignment + live cap
for (const fn of MICRO_NOTES) {
  const zh = microEntryCounts[`zh/${fn}`];
  const en = microEntryCounts[`en/${fn}`];
  if (zh === undefined || en === undefined) continue; // parity check already reported
  if (zh !== en) {
    err(`src/data/blog/{zh,en}/${fn}`, `entry count mismatch zh=${zh} en=${en} — entries pair by index, edit both sides`);
  }
  if (fn === "ai-micro-notes.md" && zh > MICRO_LIVE_CAP) {
    err(`src/data/blog/zh/${fn}`, `live file has ${zh} entries (cap ${MICRO_LIVE_CAP}) — extract a cluster or archive stale entries`);
  }
}

// 4. internal post links must resolve, and must not point at a merge stub
// (a stub only renders one "merged into" line, so readers have to click twice).
// Archived targets stay at their URL, so a live post may still link one;
// that is a warning, not an error, and does not require rewriting the body.
for (const [key, body] of Object.entries(bodies)) {
  if (key in stubs) continue; // a stub linking to its own canonical target is correct
  const sourceArchived = archived.has(key);
  const [lang, basename] = key.split("/");
  const rel = `src/data/blog/${lang}/${basename}.md`;
  // root-relative /posts/... (or the site host without /blog) renders verbatim and 404s on GitHub Pages,
  // because the site lives under the /blog base path
  for (const m of body.matchAll(/(?:(?<![\w.\-/:%])|danyuchn\.github\.io)\/posts\/(zh|en)\/([a-z0-9-]+)/g)) {
    err(rel, `internal link ${m[0]} is missing the /blog base path — write /blog/posts/${m[1]}/${m[2]}`);
  }
  const seen = new Set();
  for (const m of body.matchAll(/\/blog\/posts\/(zh|en)\/([a-z0-9-]+)/g)) {
    const target = `${m[1]}/${m[2]}`;
    if (seen.has(target)) continue;
    seen.add(target);
    if (!fs.existsSync(path.join(BLOG, m[1], `${m[2]}.md`))) {
      err(rel, `internal link /blog/posts/${target} has no post at src/data/blog/${target}.md`);
    } else if (target in stubs) {
      const canonical = stubs[target];
      err(
        rel,
        `internal link /blog/posts/${target} points at a merge stub — link to ${canonical ? `/blog/posts/${canonical}` : "its canonicalURL target"} instead`
      );
    } else if (archived.has(target) && !sourceArchived) {
      warn(rel, `internal link /blog/posts/${target} points at an archived post — link a live post on the same topic, or drop the link`);
    }
  }
}

// 5. dual-copy workflow doc must stay byte-identical
{
  const a = path.join(ROOT, ".claude/content-workflow.md");
  const b = path.join(ROOT, ".codex/content-workflow.md");
  if (fs.existsSync(a) && fs.existsSync(b)) {
    if (!fs.readFileSync(a).equals(fs.readFileSync(b))) {
      err(".claude/content-workflow.md", "diverged from .codex/content-workflow.md — copy the updated one over the other");
    }
  }
}

// --- report ---
for (const e of errors) process.stderr.write(`ERROR   ${e}\n`);
const shownWarnings = warnings.slice(0, 20);
for (const w of shownWarnings) process.stderr.write(`warning ${w}\n`);
if (warnings.length > shownWarnings.length) process.stderr.write(`warning …and ${warnings.length - shownWarnings.length} more warnings\n`);
process.stdout.write(`\ncheck:content — ${files.zh.length + files.en.length} posts, ${errors.length} error(s), ${warnings.length} warning(s)\n`);
if (errors.length > 0) process.exit(1);
