import type { Element, Root } from "hast";
import { t } from "../../i18n/ui";

// Chinese readers get a newsletter link that client JS upgrades to an email
// form on agentcrew.cc. English posts keep the 1-on-1 program link.
const TARGET = {
  zh: { base: "https://www.agentcrew.cc/newsletter", campaign: "newsletter" },
  en: { base: "https://agentcrew.cc/l3/solo", campaign: "blog_funnel_fix" },
} as const;

/**
 * Index in root.children that the CTA goes before: the middle H2
 * (index floor(count / 2)). Posts without H2 use the middle top-level
 * paragraph, and get no CTA (-1) with fewer than 4 paragraphs.
 */
function midArticleIndex(tree: Root): number {
  const indexesOf = (tag: string) =>
    tree.children.flatMap((n, i) =>
      n.type === "element" && n.tagName === tag ? [i] : []
    );
  const h2 = indexesOf("h2");
  if (h2.length) return h2[Math.floor(h2.length / 2)];
  const paragraphs = indexesOf("p");
  if (paragraphs.length < 4) return -1;
  return paragraphs[Math.floor(paragraphs.length / 2)];
}

/** Insert one lightweight CTA line in the middle of every post. */
export default function rehypeInlineCta() {
  return (
    tree: Root,
    file: { data: { astro?: { frontmatter?: { slug?: string } } } }
  ) => {
    const slug = file.data.astro?.frontmatter?.slug;
    if (!slug) return;
    const lang = slug.startsWith("en/") ? "en" : "zh";
    const target = TARGET[lang];
    const params = new URLSearchParams({
      utm_source: "blog",
      utm_medium: "post_inline",
      utm_campaign: target.campaign,
      utm_content: slug.replace(/^(zh|en)\//, ""),
    });
    const idx = midArticleIndex(tree);
    if (idx === -1) return;

    const properties: Record<string, string | string[]> = {
      className: ["post-inline-cta"],
      dataPagefindIgnore: "",
    };
    if (lang === "zh") {
      properties.dataInlineNewsletter = "";
      properties.dataSubmit = t("newsletter.submit", "zh");
      properties.dataPlaceholder = t("newsletter.placeholder", "zh");
      properties.dataSuccess = t("newsletter.success", "zh");
      properties.dataError = t("newsletter.error", "zh");
    }

    const node: Element = {
      type: "element",
      tagName: "p",
      properties,
      children: [
        {
          type: "element",
          tagName: "span",
          properties: { className: ["newsletter-lead"] },
          children: [{ type: "text", value: t("newsletter.lead", lang) }],
        },
        {
          type: "element",
          tagName: "a",
          properties: {
            href: `${target.base}?${params.toString()}`,
            target: "_blank",
            rel: ["noopener", "noreferrer"],
          },
          children: [{ type: "text", value: t("newsletter.link", lang) }],
        },
      ],
    };
    tree.children.splice(idx, 0, node);
  };
}
