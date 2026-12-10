/** Browser-side newsletter helpers shared by the inline CTA and the post-end box. */
type Gtag = (command: "event", name: string, params: object) => void;

export function sendEvent(name: string, params: Record<string, string>) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag !== "function") return;
  gtag("event", name, params);
}

export function isBrandHost(): boolean {
  return location.hostname.endsWith("agentcrew.cc");
}

export function isFormPreview(): boolean {
  return new URLSearchParams(location.search).get("formpreview") === "1";
}

export type SubmitResult = { ok: true } | { ok: false; error: string };

/** POST to /api/newsletter and report newsletter_submit on success. */
export async function submitNewsletter(input: {
  email: string;
  website: string;
  medium: "post_inline" | "post_end";
  postSlug: string;
}): Promise<SubmitResult> {
  const payload = {
    email: input.email,
    website: input.website,
    utmSource: "blog",
    utmMedium: input.medium,
    utmCampaign: "newsletter",
  };
  try {
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
    let json: { error?: string } = {};
    try {
      json = (await res.json()) as { error?: string };
    } catch {
      json = {};
    }
    if (!res.ok) return { ok: false, error: json.error ?? "" };
    sendEvent("newsletter_submit", {
      utm_source: payload.utmSource,
      utm_medium: payload.utmMedium,
      utm_campaign: payload.utmCampaign,
      post_slug: input.postSlug,
    });
    return { ok: true };
  } catch {
    return { ok: false, error: "" };
  }
}

export type BannerEvent = {
  dateLabel: string;
  title: string;
  href: string;
  cta: string;
};

/**
 * The event the agentcrew.cc site banner shows right now (/api/banner, same
 * origin through the /blog proxy). null when nothing is open, off the brand
 * host, or the request fails or takes longer than timeoutMs.
 */
export async function fetchBannerEvent(
  timeoutMs = 2500
): Promise<BannerEvent | null> {
  if (!isBrandHost()) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch("/api/banner", { signal: controller.signal });
    if (!res.ok) return null;
    const body = (await res.json()) as { item?: BannerEvent | null };
    const item = body.item;
    if (!item || !item.title || !item.cta || !item.href) return null;
    // Same-origin paths only: "//host" and "/\\host" also start with "/".
    if (new URL(item.href, location.origin).origin !== location.origin)
      return null;
    return item;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
