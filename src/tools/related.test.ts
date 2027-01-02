import { describe, it, expect } from 'vitest';
import { relatedTools, tools } from './registry';

describe('relatedTools', () => {
  it('links every tool from at least one other tool page', () => {
    const linked = new Set(tools.flatMap((t) => relatedTools(t.slug).map((r) => r.slug)));
    expect(tools.filter((t) => !linked.has(t.slug)).map((t) => t.slug)).toEqual([]);
  });

  it('never links a tool to itself or twice', () => {
    for (const t of tools) {
      const slugs = relatedTools(t.slug).map((r) => r.slug);
      expect(new Set(slugs).size).toBe(8);
      expect(slugs).not.toContain(t.slug);
    }
  });
});
