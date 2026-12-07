import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Home from '../pages/index.astro';
import { SITE_NAME } from '../site';

// Astro escapes text it renders; a site name may carry `&` or `'`.
const escaped = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

describe('site identity (src/site.ts)', () => {
  it('names the site', () => {
    expect(SITE_NAME.trim()).not.toBe('');
  });

  it('is what the home page is titled and headed with', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(Home);
    expect(html).toContain('<title>Seven Wonders Quiz</title>');
    expect(html).toContain('>Seven Wonders Quiz</h1>');
    expect(html).toContain('Can you name the Seven Ancient Wonders of the World?');
    expect(html).toContain('henrikcsc.com');
  });
});
