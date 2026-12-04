import { describe, expect, it } from 'vitest';
import {
  AI_CRAWLERS,
  buildMetaTags,
  buildRobotsTxt,
  buildSitemapXml,
  escapeAttr,
  escapeXml,
  isAbsoluteHttpUrl,
  parseSitemapUrls,
} from './seo-meta';

describe('escapeAttr / escapeXml', () => {
  it('escapes HTML attribute specials', () => {
    expect(escapeAttr(`A & B <C> "x"`)).toBe('A &amp; B &lt;C&gt; &quot;x&quot;');
  });

  it('escapes XML specials including apostrophe', () => {
    expect(escapeXml(`it's <ok> & "fine"`)).toBe(`it&apos;s &lt;ok&gt; &amp; &quot;fine&quot;`);
  });
});

describe('buildMetaTags', () => {
  it('returns empty when all fields are blank', () => {
    expect(buildMetaTags({ title: '  ', description: '', url: '' })).toBe('');
  });

  it('builds title, description, canonical, OG, and Twitter tags', () => {
    const out = buildMetaTags({
      title: 'My Site',
      description: 'A short pitch',
      url: 'https://example.com/',
      image: 'https://example.com/og.png',
      siteName: 'Example',
    });
    expect(out).toContain('<title>My Site</title>');
    expect(out).toContain('<meta name="description" content="A short pitch" />');
    expect(out).toContain('<link rel="canonical" href="https://example.com/" />');
    expect(out).toContain('<meta property="og:title" content="My Site" />');
    expect(out).toContain('<meta property="og:description" content="A short pitch" />');
    expect(out).toContain('<meta property="og:url" content="https://example.com/" />');
    expect(out).toContain('<meta property="og:type" content="website" />');
    expect(out).toContain('<meta property="og:site_name" content="Example" />');
    expect(out).toContain('<meta property="og:image" content="https://example.com/og.png" />');
    expect(out).toContain('<meta name="twitter:card" content="summary_large_image" />');
    expect(out).toContain('<meta name="twitter:title" content="My Site" />');
    expect(out).toContain('<meta name="twitter:image" content="https://example.com/og.png" />');
  });

  it('defaults twitter card to summary without an image', () => {
    const out = buildMetaTags({
      title: 'T',
      description: 'D',
      url: 'https://example.com',
      twitterCard: undefined,
    });
    expect(out).toContain('twitter:card" content="summary"');
    expect(out).not.toContain('og:image');
  });

  it('escapes quotes in attribute values', () => {
    const out = buildMetaTags({
      title: 'Say "hello"',
      description: 'A & B',
      url: 'https://example.com/?q="x"',
    });
    expect(out).toContain('content="Say &quot;hello&quot;"');
    expect(out).toContain('content="A &amp; B"');
    expect(out).toContain('href="https://example.com/?q=&quot;x&quot;"');
  });

  it('honors an explicit twitter card type', () => {
    const out = buildMetaTags({
      title: 'T',
      description: 'D',
      url: 'https://example.com',
      image: 'https://example.com/a.png',
      twitterCard: 'summary',
    });
    expect(out).toContain('twitter:card" content="summary"');
  });
});

describe('buildRobotsTxt', () => {
  it('builds allow-all with optional sitemap', () => {
    expect(buildRobotsTxt({ preset: 'allow-all' })).toBe('User-agent: *\nAllow: /\n');
    expect(buildRobotsTxt({ preset: 'allow-all', sitemapUrl: 'https://ex.com/sitemap.xml' })).toBe(
      'User-agent: *\nAllow: /\n\nSitemap: https://ex.com/sitemap.xml\n',
    );
  });

  it('blocks common AI crawlers while allowing everyone else', () => {
    const out = buildRobotsTxt({ preset: 'block-ai' });
    expect(out).toContain('User-agent: *\nAllow: /');
    for (const bot of AI_CRAWLERS) {
      expect(out).toContain(`User-agent: ${bot}\nDisallow: /`);
    }
  });

  it('blocks a folder and normalizes a leading slash', () => {
    expect(buildRobotsTxt({ preset: 'block-folder', folder: 'admin' })).toBe(
      'User-agent: *\nAllow: /\nDisallow: /admin\n',
    );
    expect(buildRobotsTxt({ preset: 'block-folder', folder: '/drafts/' })).toBe(
      'User-agent: *\nAllow: /\nDisallow: /drafts/\n',
    );
  });

  it('uses a default folder when none is given', () => {
    expect(buildRobotsTxt({ preset: 'block-folder' })).toContain('Disallow: /private/');
  });
});

describe('sitemap helpers', () => {
  it('accepts only absolute http(s) URLs', () => {
    expect(isAbsoluteHttpUrl('https://a.com/x')).toBe(true);
    expect(isAbsoluteHttpUrl('http://a.com')).toBe(true);
    expect(isAbsoluteHttpUrl('/relative')).toBe(false);
    expect(isAbsoluteHttpUrl('ftp://a.com')).toBe(false);
    expect(isAbsoluteHttpUrl('not a url')).toBe(false);
  });

  it('parses lines, skips invalids, and dedupes', () => {
    expect(
      parseSitemapUrls(`
https://a.com/
not-a-url
/relative
https://a.com/
https://b.com/page

ftp://skip.me
`),
    ).toEqual(['https://a.com/', 'https://b.com/page']);
  });

  it('builds an empty urlset when nothing is valid', () => {
    expect(buildSitemapXml('nope\n/rel')).toBe(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n</urlset>\n`,
    );
  });

  it('XML-escapes URLs in loc elements', () => {
    const out = buildSitemapXml('https://example.com/a&b?x="1"\nhttps://ok.com/');
    expect(out).toContain('<loc>https://example.com/a&amp;b?x=&quot;1&quot;</loc>');
    expect(out).toContain('<loc>https://ok.com/</loc>');
    expect(out).toMatch(/^<\?xml version="1.0" encoding="UTF-8"\?>/);
  });
});
