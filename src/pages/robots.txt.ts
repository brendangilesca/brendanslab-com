import type { APIContext } from 'astro';
import { SITE_URL, toSiteUrl } from '../utils/seo';

export async function GET(context: APIContext) {
  const site = context.site ?? SITE_URL;
  const sitemapUrl = toSiteUrl('/sitemap-index.xml', site);

  const content = [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${sitemapUrl}`,
    '',
  ].join('\n');

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
