import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import { Resvg } from "@resvg/resvg-js";
import { type CollectionEntry } from "astro:content";
import { SITE } from "@/config";
import postOgImage from "./og-templates/post";
import siteOgImage from "./og-templates/site";

const CACHE_DIR = path.resolve(process.cwd(), ".cache/og-images");

function fileHash(relPath: string): string {
  const fullPath = path.resolve(process.cwd(), relPath);
  return existsSync(fullPath)
    ? createHash("sha256")
        .update(readFileSync(fullPath))
        .digest("hex")
        .slice(0, 12)
    : "missing";
}

const POST_TEMPLATE_HASH = fileHash("src/utils/og-templates/post.js");
const SITE_TEMPLATE_HASH = fileHash("src/utils/og-templates/site.js");
const FONT_LOADER_HASH = fileHash("src/utils/loadGoogleFont.ts");

function svgBufferToPngBuffer(svg: string) {
  const resvg = new Resvg(svg);
  const pngData = resvg.render();
  return pngData.asPng();
}

async function cachedPng(
  keyPayload: Record<string, unknown>,
  render: () => Promise<Buffer | Uint8Array>
): Promise<Buffer> {
  const hash = createHash("sha256")
    .update(JSON.stringify(keyPayload))
    .digest("hex")
    .slice(0, 32);
  const cachePath = path.join(CACHE_DIR, `${hash}.png`);

  if (existsSync(cachePath)) {
    return readFileSync(cachePath);
  }

  const png = Buffer.from(await render());
  mkdirSync(CACHE_DIR, { recursive: true });
  const tmpPath = `${cachePath}.${process.pid}.${Math.random().toString(36).slice(2)}.tmp`;
  writeFileSync(tmpPath, png);
  renameSync(tmpPath, cachePath);
  return png;
}

export async function generateOgImageForPost(post: CollectionEntry<"blog">) {
  const dateLabel = new Date(post.data.pubDatetime).toISOString().slice(0, 10);
  return cachedPng(
    {
      v: "post-v1",
      tpl: POST_TEMPLATE_HASH,
      font: FONT_LOADER_HASH,
      title: post.data.title,
      author: post.data.author,
      dateLabel,
      siteTitle: SITE.title,
      website: SITE.website,
    },
    async () => svgBufferToPngBuffer(await postOgImage(post))
  );
}

export async function generateOgImageForSite() {
  return cachedPng(
    {
      v: "site-v1",
      tpl: SITE_TEMPLATE_HASH,
      font: FONT_LOADER_HASH,
      siteTitle: SITE.title,
      desc: SITE.desc,
      author: SITE.author,
      website: SITE.website,
    },
    async () => svgBufferToPngBuffer(await siteOgImage())
  );
}
