import { lazy, type ComponentType } from 'react';

/**
 * React.lazy that renders without suspending once preload() has finished. main.tsx relies on it
 * to swap the prerendered page for the app in one commit, with no blank fallback in between.
 */
export function preloadableLazy(load: () => Promise<{ default: ComponentType }>) {
  let loaded: { default: ComponentType } | undefined;
  // A failed preload is ignored: the real render retries and shows the error boundary
  const preload = () => load().then((m) => void (loaded = m), () => {});
  // A thenable that resolves synchronously is read by React in the same render
  const Component = lazy(() => (loaded ? ({ then: (ok: (m: typeof loaded) => void) => ok(loaded) } as unknown as ReturnType<typeof load>) : load()));
  return { Component, preload };
}
