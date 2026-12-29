import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { POST_TAGS } from '../content.config';
import { estimateReadTime } from '../utils/tags';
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

  const payload = {
    site: {
      name: SITE_NAME,
      url: toSiteUrl('/', site),
      description: DEFAULT_DESCRIPTION,
      language: 'en-AU',
      llmsTxt: toSiteUrl('/llms.txt', site),
      llmsFullTxt: toSiteUrl('/llms-full.txt', site),
      rss: toSiteUrl('/rss.xml', site),
    },
    author: {
      name: 'Brendan Giles',
      location: 'Sydney, Australia',
      aboutUrl: toSiteUrl('/about/', site),
      mainSite: 'https://brendangiles.com',
    },
    tags: [...POST_TAGS],
    count: posts.length,
    posts: posts.map((post) => ({
      slug: post.id,
      title: post.data.title,
      date: post.data.date.toISOString().slice(0, 10),
      tag: post.data.tag,
      description: extractDescription(post.data.excerpt, post.body, 200),
      readTime: estimateReadTime(post.body),
      url: toSiteUrl(`/posts/${post.id}/`, site),
      markdownUrl: toSiteUrl(`/posts/${post.id}.md`, site),
    })),
  };

  return new Response(JSON.stringify(payload, null, 2) + '\n', {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
}
