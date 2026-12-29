import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import {
  DEFAULT_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  extractDescription,
  toSiteUrl,
} from '../utils/seo';

export async function GET(context: APIContext) {
  const site = context.site ?? SITE_URL;
  const posts = (await getCollection('posts', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );

  const lines: string[] = [
    `# ${SITE_NAME}`,
    '',
    `> ${DEFAULT_DESCRIPTION}`,
    '',
    "Brendan's Lab is Brendan Giles's personal blog for hobbies, side projects, weekend builds, games, coding experiments, and workbench notes. For his professional writing on Australian economics, insolvency, and SME business, see https://brendangiles.com.",
    '',
    '## Key Endpoints',
    '',
    `- [Home](${toSiteUrl('/', site)}): Full feed of published posts with category tag filters.`,
    `- [About](${toSiteUrl('/about/', site)}): Background on the lab and author.`,
    `- [Posts JSON Index](${toSiteUrl('/posts.json', site)}): Machine-readable index of all published posts with dates, tags, summaries, and Markdown URLs.`,
    `- [Full Markdown Corpus](${toSiteUrl('/llms-full.txt', site)}): Complete plain-Markdown digest of the About bio and all published posts.`,
    `- [RSS Feed](${toSiteUrl('/rss.xml', site)}): XML syndication feed.`,
    `- [Sitemap](${toSiteUrl('/sitemap-index.xml', site)}): XML sitemap for search crawlers.`,
    '',
    '## Posts (Clean Markdown)',
    '',
    'Each published post is available as clean HTML at `/posts/<slug>/` and as clean Markdown at `/posts/<slug>.md`.',
    '',
  ];

  for (const post of posts) {
    const isoDate = post.data.date.toISOString().slice(0, 10);
    const mdUrl = toSiteUrl(`/posts/${post.id}.md`, site);
    const summary = extractDescription(post.data.excerpt, post.body, 180);
    lines.push(`- [${post.data.title}](${mdUrl}) (${isoDate}, ${post.data.tag}): ${summary}`);
  }

  lines.push('');

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
