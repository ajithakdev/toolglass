import { catalog, CATEGORIES, type ToolInfo } from './catalog';
import { type LazyExoticComponent, type ComponentType, type ReactNode } from 'react';
import { preloadableLazy } from '../lib/preloadableLazy';
import {
  KeyRound,
  FileBadge2,
  Fingerprint,
  Leaf,
  Zap,
  Hash,
  Binary,
  Clock,
  Braces,
  ScanEye,
  Link,
  Palette,
  Regex,
  Code2,
  Globe2,
  QrCode,
  FileText,
  Terminal,
  Type,
  WholeWord,
  GitCompare,
  StickyNote,
  Ruler,
  Percent,
  Earth,
  Timer,
  ImageDown,
  Video,
  Sheet,
  ArrowLeftRight,
  Database,
  Signal,
  Calculator,
  Ampersand,
  ListFilter,
  Keyboard,
  ScanText,
  Network,
  FileType,
  ShieldCheck,
  MonitorSmartphone,
} from 'lucide-react';

export interface ToolMeta extends ToolInfo {
  icon: ReactNode;
  Component: LazyExoticComponent<ComponentType>;
  /** Starts downloading the tool's chunk so opening it is instant. Safe to call repeatedly. */
  preload: () => Promise<void>;
}

const visuals: Record<string, Pick<ToolMeta, 'icon' | 'Component' | 'preload'>> = {
  'password': {
    icon: <KeyRound size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./password/PasswordTool')),
  },
  'jwt': {
    icon: <FileBadge2 size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./jwt/JwtTool')),
  },
  'uuid': {
    icon: <Fingerprint size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./uuid/UuidTool')),
  },
  'objectid': {
    icon: <Leaf size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./objectid/ObjectIdTool')),
  },
  'nanoid': {
    icon: <Zap size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./nanoid/NanoIdTool')),
  },
  'hash': {
    icon: <Hash size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./hash/HashTool')),
  },
  'base64': {
    icon: <Binary size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./base64/Base64Tool')),
  },
  'timestamp': {
    icon: <Clock size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./timestamp/TimestampTool')),
  },
  'json': {
    icon: <Braces size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./json/JsonTool')),
  },
  'jwt-decode': {
    icon: <ScanEye size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./jwt-decode/JwtDecodeTool')),
  },
  'url': {
    icon: <Link size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./url/UrlTool')),
  },
  'color': {
    icon: <Palette size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./color/ColorTool')),
  },
  'regex': {
    icon: <Regex size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./regex/RegexTool')),
  },
  'json-to-ts': {
    icon: <Code2 size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./json-to-ts/JsonToTsTool')),
  },
  'api-tester': {
    icon: <Globe2 size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./curl-to-fetch/CurlTool')),
  },
  'qr': {
    icon: <QrCode size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./qr/QrTool')),
  },
  'markdown': {
    icon: <FileText size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./markdown/MarkdownTool')),
  },
  'chmod': {
    icon: <Terminal size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./chmod/ChmodTool')),
  },
  'case-converter': {
    icon: <Type size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./case-converter/CaseConverterTool')),
  },
  'word-counter': {
    icon: <WholeWord size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./word-counter/WordCounterTool')),
  },
  'text-diff': {
    icon: <GitCompare size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./text-diff/TextDiffTool')),
  },
  'notepad': {
    icon: <StickyNote size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./notepad/NotepadTool')),
  },
  'unit-converter': {
    icon: <Ruler size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./unit-converter/UnitConverterTool')),
  },
  'percentage': {
    icon: <Percent size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./percentage/PercentageTool')),
  },
  'world-clock': {
    icon: <Earth size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./world-clock/WorldClockTool')),
  },
  'timer': {
    icon: <Timer size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./timer/TimerTool')),
  },
  'image-compress': {
    icon: <ImageDown size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./image-compress/ImageCompressTool')),
  },
  'screen-recorder': {
    icon: <Video size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./screen-recorder/ScreenRecorderTool')),
  },
  'csv-json': {
    icon: <Sheet size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./csv-json/CsvJsonTool')),
  },
  'yaml-toml': {
    icon: <ArrowLeftRight size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./yaml-toml/YamlTomlTool')),
  },
  'sql-format': {
    icon: <Database size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./sql-format/SqlFormatTool')),
  },
  'http-status': {
    icon: <Signal size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./http-status/HttpStatusTool')),
  },
  'number-base': {
    icon: <Calculator size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./number-base/NumberBaseTool')),
  },
  'html-entities': {
    icon: <Ampersand size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./html-entities/HtmlEntitiesTool')),
  },
  'list-transform': {
    icon: <ListFilter size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./list-transform/ListTransformTool')),
  },
  'keycode': {
    icon: <Keyboard size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./keycode/KeycodeTool')),
  },
  'unicode': {
    icon: <ScanText size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./unicode/UnicodeTool')),
  },
  'subnet': {
    icon: <Network size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./subnet/SubnetTool')),
  },
  'mime-types': {
    icon: <FileType size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./mime-types/MimeTypesTool')),
  },
  'json-to-zod': {
    icon: <ShieldCheck size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./json-to-zod/JsonToZodTool')),
  },
  'user-agent': {
    icon: <MonitorSmartphone size={22} strokeWidth={1.5} color="var(--ink)" />,
    ...preloadableLazy(() => import('./user-agent/UserAgentTool')),
  },
};

export const tools: ToolMeta[] = catalog.map((info) => ({ ...info, ...visuals[info.slug]! }));

/** Sorts tools A to Z by title. The one place category lists get their order. */
export const byTitle = <T extends { title: string }>(list: T[]): T[] => [...list].sort((a, b) => a.title.localeCompare(b.title));

export const toolsInCategory = (category: string): ToolMeta[] => byTitle(tools.filter((t) => t.category === category));

export const toolBySlug = (slug: string): ToolMeta | undefined =>
  tools.find((t) => t.slug === slug);

export const preloadTool = (slug: string) => toolBySlug(slug)?.preload();

/** Preloads the given tools once the browser is idle, unless the user asked to save data. */
export function preloadWhenIdle(slugs: string[]) {
  if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
  const run = () => slugs.forEach(preloadTool);
  if ('requestIdleCallback' in window) window.requestIdleCallback(run);
  else setTimeout(run, 1500);
}

const CATEGORY_RING = CATEGORIES.flatMap((c) => toolsInCategory(c.id));

/**
 * Up to 8 related tools: the ones after this tool in its category, then the categories that follow.
 * The first is always the next tool in the ring, so every tool is linked from at least one page.
 */
export function relatedTools(slug: string): ToolMeta[] {
  const i = CATEGORY_RING.findIndex((t) => t.slug === slug);
  if (i < 0) return [];
  const after = [...CATEGORY_RING.slice(i + 1), ...CATEGORY_RING.slice(0, i)];
  const same = after.filter((t) => t.category === CATEGORY_RING[i]!.category);
  return [...new Set([after[0]!, ...same, ...after])].slice(0, 8);
}
