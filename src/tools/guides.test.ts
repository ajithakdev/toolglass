import { describe, it, expect } from 'vitest';
import { catalog } from './catalog';
import { guideFaq, guides } from './guides';

describe('tool guides', () => {
  it('has a guide for every tool and no orphans', () => {
    expect(Object.keys(guides).sort()).toEqual(catalog.map((t) => t.slug).sort());
  });

  it('gives each tool 3 steps and its own questions, without dashes', () => {
    for (const t of catalog) {
      const g = guides[t.slug]!;
      expect(g.steps, t.slug).toHaveLength(3);
      expect(g.faq.length, t.slug).toBeGreaterThanOrEqual(2);
      const text = [...g.steps, ...g.faq.flatMap((f) => [f.q, f.a])].join(' ');
      expect(text, t.slug).not.toMatch(/[–—]/);
    }
  });

  it('adds the upload and offline questions to every tool', () => {
    const qs = guideFaq('qr', 'QR Code Generator').map((f) => f.q);
    expect(qs).toContain('Is my data uploaded when I use QR Code Generator?');
    expect(qs).toContain('Does it work offline?');
    expect(guideFaq('api-tester', 'API Tester')[2]!.q).toContain('API keys');
  });
});
