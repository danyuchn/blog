import type { Lang } from "@/utils/i18n";

/**
 * Reading-route guide pages ("complete guides"). Each entry points at a
 * zh/en post pair; the shelf hides entries whose post is not published yet.
 */
export type GuideEntry = {
  /** Basename shared by the zh/en post pair. */
  slug: string;
  label_zh: string;
  label_en: string;
};

export const GUIDES: GuideEntry[] = [
  {
    slug: "harness-complete-guide",
    label_zh: "AI 工作設定完全指南",
    label_en: "AI Work Setup",
  },
  {
    slug: "quota-complete-guide",
    label_zh: "AI 額度管理完全指南",
    label_en: "AI Quota Management",
  },
  {
    slug: "model-choice-complete-guide",
    label_zh: "選 AI 模型完全指南",
    label_en: "Choosing AI Models",
  },
  {
    slug: "ai-safety-complete-guide",
    label_zh: "AI 安全完全指南",
    label_en: "AI Safety",
  },
  {
    slug: "team-ai-adoption-complete-guide",
    label_zh: "帶團隊導入 AI 完全指南",
    label_en: "Bringing AI to Your Team",
  },
];

/** Retired start-here pages and the guide each one now redirects to. */
export const START_REDIRECTS: Record<string, string> = {
  "first-task": "harness-complete-guide",
  "save-money": "quota-complete-guide",
  automate: "harness-complete-guide",
  "pick-tools": "model-choice-complete-guide",
  attention: "harness-complete-guide",
};

export function guidesPath(lang: Lang): string {
  return lang === "en" ? "/en/guides/" : "/guides/";
}

export function guidePostPath(slug: string, lang: Lang): string {
  return `/posts/${lang}/${slug}/`;
}
