// @vitest-environment node
import { describe, it, expect } from 'vitest';
import { render } from './prerender';

describe('prerender', () => {
  it('renders a tool page with its text and links, without the tool itself', async () => {
    const html = (await render('/tools/uuid')).replaceAll('<!-- -->', ''); // React's text separators
    expect(html).toMatch(/<h1[^>]*>UUID<\/h1>/);
    expect(html).toContain('How to use UUID');
    expect(html).toContain('href="/tools/"');
    expect(html).not.toContain('<script');
  });
});
