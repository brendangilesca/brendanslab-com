import { getCollection } from 'astro:content';
import type { APIContext, GetStaticPaths } from 'astro';
import { estimateReadTime } from '../../utils/tags';
import {
  SITE_URL,
  extractDescription,
  renderMarkdownForAgents,
  toSiteUrl,
} from '../../utils/seo';

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.map((post) => ({
    params: { slug: post.id },
    props: { post },
  }));
};

function yamlString(value: string): string {
  return JSON.stringify(value);
}

export async function GET(context: APIContext) {
  const { post } = context.props as {
    post: Awaited<ReturnType<typeof getCollection<'posts'>>>[number];
  };
  const site = context.site ?? SITE_URL;
  const isoDate = post.data.date.toISOString().slice(0, 10);
  const htmlUrl = toSiteUrl(`/posts/${post.id}/`, site);
  const description = extractDescription(post.data.excerpt, post.body, 200);
  const readTime = estimateReadTime(post.body);
  const cleanBody = renderMarkdownForAgents(post.body);

  const lines = [
    '---',
    `title: ${yamlString(post.data.title)}`,
    `date: ${isoDate}`,
    'author: "Brendan Giles"',
    `tag: ${yamlString(post.data.tag)}`,
    `url: ${yamlString(htmlUrl)}`,
    `readTime: ${yamlString(readTime)}`,
    `description: ${yamlString(description)}`,
    '---',
    '',
    `# ${post.data.title}`,
    '',
    cleanBody,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
}
