import { toolBySlug } from '../tools/registry';
import { preloadableLazy } from './preloadableLazy';

export const about = preloadableLazy(() => import('../pages/About').then((m) => ({ default: m.About })));
export const hub = preloadableLazy(() => import('../pages/ToolsHub').then((m) => ({ default: m.ToolsHub })));

/** Loads the code a path needs, so its first render does not suspend. */
export function preloadRoute(pathname: string): Promise<void> | undefined {
  const p = pathname.replace(/\/+$/, '');
  if (p === '/about') return about.preload();
  if (p === '/tools') return hub.preload();
  if (p.startsWith('/tools/')) return toolBySlug(p.slice(7))?.preload();
}
