import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import {
  DEFAULT_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  renderMarkdownForAgents,
  toSiteUrl,
} from '../utils/seo';

export async function GET(context: APIContext) {
  const site = context.site ?? SITE_URL;
  const posts = (await getCollection('posts', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );

  const sections: string[] = [
    `# ${SITE_NAME} — Full Site Digest`,
    '',
    `> ${DEFAULT_DESCRIPTION}`,
    '',
    `- Site: ${toSiteUrl('/', site)}`,
    `- Index: ${toSiteUrl('/llms.txt', site)}`,
    `- JSON Catalog: ${toSiteUrl('/posts.json', site)}`,
    `- Published Posts: ${posts.length}`,
    '',
    '## About',
    '',
    "Welcome to Brendan's Lab — Brendan Giles's personal notebook for hobbies, side projects, experiments, and whatever he happens to be tinkering with after hours.",
    '',
    'For professional writing on Australian economics, insolvency, and SME business, see https://brendangiles.com.',
    '',
    '---',
    '',
  ];

  for (const post of posts) {
    const isoDate = post.data.date.toISOString().slice(0, 10);
    const htmlUrl = toSiteUrl(`/posts/${post.id}/`, site);
    const mdUrl = toSiteUrl(`/posts/${post.id}.md`, site);
    const body = renderMarkdownForAgents(post.body);

    sections.push(
      `## ${post.data.title}`,
      '',
      `- Date: ${isoDate}`,
      `- Tag: ${post.data.tag}`,
      `- URL: ${htmlUrl}`,
      `- Markdown: ${mdUrl}`,
      '',
      body,
      '',
      '---',
      ''
    );
  }

  return new Response(sections.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
