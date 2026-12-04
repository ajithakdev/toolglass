/** Escape text for use inside an HTML attribute value (double-quoted). */
export function escapeAttr(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/** Escape text for XML text/attribute content. */
export function escapeXml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export type TwitterCard = 'summary' | 'summary_large_image';

export interface MetaTagInput {
  title: string;
  description: string;
  url: string;
  image?: string;
  siteName?: string;
  type?: string;
  twitterCard?: TwitterCard;
}

/** Build HTML meta, Open Graph, and Twitter tags from form fields. */
export function buildMetaTags(input: MetaTagInput): string {
  const title = input.title.trim();
  const description = input.description.trim();
  const url = input.url.trim();
  const image = input.image?.trim() ?? '';
  const siteName = input.siteName?.trim() ?? '';
  const type = (input.type?.trim() || 'website');
  const twitterCard = input.twitterCard ?? (image ? 'summary_large_image' : 'summary');

  if (!title && !description && !url) return '';

  const lines: string[] = [];
  if (title) lines.push(`<title>${escapeAttr(title)}</title>`);
  if (description) lines.push(`<meta name="description" content="${escapeAttr(description)}" />`);
  if (url) lines.push(`<link rel="canonical" href="${escapeAttr(url)}" />`);

  if (title) lines.push(`<meta property="og:title" content="${escapeAttr(title)}" />`);
  if (description) lines.push(`<meta property="og:description" content="${escapeAttr(description)}" />`);
  if (url) lines.push(`<meta property="og:url" content="${escapeAttr(url)}" />`);
  lines.push(`<meta property="og:type" content="${escapeAttr(type)}" />`);
  if (siteName) lines.push(`<meta property="og:site_name" content="${escapeAttr(siteName)}" />`);
  if (image) lines.push(`<meta property="og:image" content="${escapeAttr(image)}" />`);

  lines.push(`<meta name="twitter:card" content="${escapeAttr(twitterCard)}" />`);
  if (title) lines.push(`<meta name="twitter:title" content="${escapeAttr(title)}" />`);
  if (description) lines.push(`<meta name="twitter:description" content="${escapeAttr(description)}" />`);
  if (image) lines.push(`<meta name="twitter:image" content="${escapeAttr(image)}" />`);

  return lines.join('\n');
}

export type RobotsPreset = 'allow-all' | 'block-ai' | 'block-folder';

export interface RobotsInput {
  preset: RobotsPreset;
  /** Absolute sitemap URL, optional. */
  sitemapUrl?: string;
  /** Path to disallow when preset is block-folder, e.g. /admin */
  folder?: string;
}

/** Common generative-AI crawler user-agents. */
export const AI_CRAWLERS = [
  'GPTBot',
  'ChatGPT-User',
  'Google-Extended',
  'anthropic-ai',
  'ClaudeBot',
  'Bytespider',
  'CCBot',
  'PerplexityBot',
  'Diffbot',
] as const;

function normalizeFolder(folder: string): string {
  const t = folder.trim();
  if (!t) return '/private/';
  return t.startsWith('/') ? t : `/${t}`;
}

/** Build a robots.txt from a preset and optional sitemap / folder. */
export function buildRobotsTxt(input: RobotsInput): string {
  const sitemap = input.sitemapUrl?.trim() ?? '';
  const lines: string[] = [];

  if (input.preset === 'allow-all') {
    lines.push('User-agent: *', 'Allow: /');
  } else if (input.preset === 'block-ai') {
    lines.push('User-agent: *', 'Allow: /', '');
    for (const bot of AI_CRAWLERS) {
      lines.push(`User-agent: ${bot}`, 'Disallow: /', '');
    }
    // Drop trailing blank after last bot block
    if (lines[lines.length - 1] === '') lines.pop();
  } else {
    const path = normalizeFolder(input.folder ?? '');
    lines.push('User-agent: *', 'Allow: /', `Disallow: ${path}`);
  }

  if (sitemap) {
    lines.push('', `Sitemap: ${sitemap}`);
  }

  return lines.join('\n') + '\n';
}

/** True when the string is an absolute http(s) URL. */
export function isAbsoluteHttpUrl(line: string): boolean {
  try {
    const u = new URL(line);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Parse a pasted list of URLs (one per line).
 * Skips blanks and anything that is not an absolute http(s) URL.
 */
export function parseSitemapUrls(pasted: string): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of pasted.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || !isAbsoluteHttpUrl(line) || seen.has(line)) continue;
    seen.add(line);
    out.push(line);
  }
  return out;
}

/** Build a basic sitemap.xml from pasted URLs. Invalid lines are skipped. */
export function buildSitemapXml(pasted: string): string {
  const urls = parseSitemapUrls(pasted);
  if (urls.length === 0) {
    return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n</urlset>\n`;
  }
  const body = urls.map((u) => `  <url>\n    <loc>${escapeXml(u)}</loc>\n  </url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}
