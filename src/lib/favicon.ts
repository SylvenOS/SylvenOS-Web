// Finds a project's own icon from its live site, so each project card shows its favicon.

const TIMEOUT_MS = 4000;

/** Higher is better: SVG scales perfectly, then large touch icons, then bigger bitmaps. */
function scoreIcon(rel: string, href: string, type: string, sizes: string): number {
  if (type.includes("svg") || /\.svg(\?|$)/i.test(href)) return 10_000;
  if (rel.includes("apple-touch-icon")) return 5_000;
  return parseInt(sizes, 10) || 16;
}

/** Picks the best `<link rel="...icon">` in a page, resolved against the page URL. */
export function pickIcon(html: string, pageUrl: string): string | undefined {
  let best: { url: string; score: number } | undefined;

  for (const [tag] of html.matchAll(/<link\b[^>]*>/gi)) {
    const attr = (name: string) =>
      tag.match(new RegExp(`\\s${name}\\s*=\\s*["']([^"']*)["']`, "i"))?.[1] ?? "";

    const rel = attr("rel").toLowerCase();
    // mask-icon is a monochrome silhouette meant for Safari pinned tabs.
    if (!rel.includes("icon") || rel.includes("mask-icon")) continue;

    const href = attr("href").replace(/&amp;/g, "&");
    if (!href) continue;

    let url: URL;
    try {
      url = new URL(href, pageUrl);
    } catch {
      continue;
    }
    if (url.protocol !== "https:") continue;

    const score = scoreIcon(rel, href, attr("type").toLowerCase(), attr("sizes"));
    if (!best || score > best.score) best = { url: url.toString(), score };
  }

  return best?.url;
}

/** Returns undefined (never throws) when the site is down or declares no icon. */
export async function resolveFavicon(liveUrl: string | undefined): Promise<string | undefined> {
  if (!liveUrl) return undefined;
  try {
    const response = await fetch(liveUrl, { signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!response.ok) return undefined;
    return pickIcon(await response.text(), response.url || liveUrl);
  } catch {
    return undefined;
  }
}
