import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { withBase } from '../utils/tags';
import { DEFAULT_DESCRIPTION, SITE_NAME, SITE_URL, extractDescription } from '../utils/seo';

export async function GET(context: APIContext) {
  const posts = (await getCollection('posts', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );

  return rss({
    title: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    site: context.site ?? SITE_URL,
    customData: '<language>en-au</language>',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: extractDescription(post.data.excerpt, post.body, 280),
      categories: [post.data.tag],
      link: withBase(`/posts/${post.id}/`),
    })),
  });
}
