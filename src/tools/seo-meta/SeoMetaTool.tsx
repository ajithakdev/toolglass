import { useMemo, useState } from 'react';
import { Field, TextArea, TextInput } from '../../components/ui/Field';
import { Output } from '../../components/ui/Output';
import { Segmented } from '../../components/ui/Segmented';
import { ToolLayout } from '../../components/ToolLayout';
import {
  buildMetaTags,
  buildRobotsTxt,
  buildSitemapXml,
  parseSitemapUrls,
  type RobotsPreset,
  type TwitterCard,
} from './seo-meta';

type Mode = 'meta' | 'robots' | 'sitemap';

export default function SeoMetaTool() {
  const [mode, setMode] = useState<Mode>('meta');

  // Meta tags
  const [title, setTitle] = useState('My page title');
  const [description, setDescription] = useState('A short description for search and social previews.');
  const [url, setUrl] = useState('https://example.com/');
  const [image, setImage] = useState('https://example.com/og-image.png');
  const [siteName, setSiteName] = useState('Example');
  const [twitterCard, setTwitterCard] = useState<TwitterCard>('summary_large_image');

  // robots.txt
  const [robotsPreset, setRobotsPreset] = useState<RobotsPreset>('allow-all');
  const [sitemapUrl, setSitemapUrl] = useState('https://example.com/sitemap.xml');
  const [folder, setFolder] = useState('/admin');

  // sitemap.xml
  const [urlList, setUrlList] = useState(
    'https://example.com/\nhttps://example.com/about\nhttps://example.com/blog',
  );

  const metaOut = useMemo(
    () => buildMetaTags({ title, description, url, image, siteName, twitterCard }),
    [title, description, url, image, siteName, twitterCard],
  );

  const robotsOut = useMemo(
    () => buildRobotsTxt({ preset: robotsPreset, sitemapUrl, folder }),
    [robotsPreset, sitemapUrl, folder],
  );

  const sitemapOut = useMemo(() => buildSitemapXml(urlList), [urlList]);
  const validCount = useMemo(() => parseSitemapUrls(urlList).length, [urlList]);

  const out = mode === 'meta' ? metaOut : mode === 'robots' ? robotsOut : sitemapOut;
  const outLabel =
    mode === 'meta' ? 'Generated meta tags' : mode === 'robots' ? 'Generated robots.txt' : 'Generated sitemap.xml';

  return (
    <ToolLayout>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Segmented<Mode>
          label="Output"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'meta', label: 'Meta tags' },
            { value: 'robots', label: 'robots.txt' },
            { value: 'sitemap', label: 'sitemap.xml' },
          ]}
        />

        {mode === 'meta' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
            <Field label="Title" hint={`${title.trim().length} chars`}>
              <TextInput value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Page title" />
            </Field>
            <Field label="Canonical URL">
              <TextInput value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com/page" spellCheck={false} />
            </Field>
            <Field label="Description" hint={`${description.trim().length} chars`} style={{ gridColumn: '1 / -1' }}>
              <TextArea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                placeholder="One or two sentences for search results"
                style={{ minHeight: 80 }}
              />
            </Field>
            <Field label="OG image URL">
              <TextInput value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://example.com/og.png" spellCheck={false} />
            </Field>
            <Field label="Site name">
              <TextInput value={siteName} onChange={(e) => setSiteName(e.target.value)} placeholder="Brand name" />
            </Field>
            <Segmented<TwitterCard>
              label="Twitter card"
              size="sm"
              value={twitterCard}
              onChange={setTwitterCard}
              options={[
                { value: 'summary', label: 'summary' },
                { value: 'summary_large_image', label: 'large image' },
              ]}
            />
          </div>
        )}

        {mode === 'robots' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Segmented<RobotsPreset>
              label="Preset"
              value={robotsPreset}
              onChange={setRobotsPreset}
              options={[
                { value: 'allow-all', label: 'Allow all' },
                { value: 'block-ai', label: 'Block AI crawlers' },
                { value: 'block-folder', label: 'Block a folder' },
              ]}
            />
            {robotsPreset === 'block-folder' && (
              <Field label="Folder to disallow" hint="Path on your site">
                <TextInput value={folder} onChange={(e) => setFolder(e.target.value)} placeholder="/admin" spellCheck={false} />
              </Field>
            )}
            <Field label="Sitemap URL" hint="optional">
              <TextInput
                value={sitemapUrl}
                onChange={(e) => setSitemapUrl(e.target.value)}
                placeholder="https://example.com/sitemap.xml"
                spellCheck={false}
              />
            </Field>
          </div>
        )}

        {mode === 'sitemap' && (
          <Field label="URLs" hint={`${validCount} valid`}>
            <TextArea
              value={urlList}
              onChange={(e) => setUrlList(e.target.value)}
              rows={8}
              placeholder={'https://example.com/\nhttps://example.com/about'}
              spellCheck={false}
            />
          </Field>
        )}

        <Field label="Result">
          <Output value={out} multiline label={outLabel} placeholder="Fill in the fields above" />
        </Field>
      </div>
    </ToolLayout>
  );
}
