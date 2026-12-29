import { withBase } from './tags';

export const SITE_URL = 'https://brendanslab.com';
export const SITE_NAME = "Brendan's Lab";
export const DEFAULT_TITLE = "Brendan's Lab — Side Projects, Hobbies, Builds & Experiments";
export const DEFAULT_DESCRIPTION =
  "Brendan Giles's personal lab notebook for hobbies, side projects, weekend builds, games, coding experiments, and tinkering.";
export const DEFAULT_OG_IMAGE = '/og-default.png';
export const DEFAULT_OG_IMAGE_ALT =
  "Brendan's Lab — retro Synth Workbench card with neon rainbow stripe and grid backdrop";

export function toAbsoluteUrl(pathOrUrl: string, site: URL | string = SITE_URL): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const origin = typeof site === 'string' ? site : site.toString();
  return new URL(pathOrUrl, origin).toString();
}

export function toSiteUrl(path: string, site: URL | string = SITE_URL): string {
  return toAbsoluteUrl(withBase(path), site);
}

export function buildAuthorPerson(site: URL | string = SITE_URL) {
  const rootUrl = toSiteUrl('/', site);
  return {
    '@type': 'Person',
    '@id': `${rootUrl}#person`,
    name: 'Brendan Giles',
    url: toSiteUrl('/about/', site),
    description:
      'Tinkerer, builder, and writer based in Sydney sharing side projects, hobbies, games, and experiments.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Sydney',
      addressRegion: 'NSW',
      addressCountry: 'AU',
    },
    sameAs: ['https://brendangiles.com', 'https://github.com/brendangilesca'],
    knowsAbout: [
      'Side Projects',
      'Software & AI Experiments',
      'DIY Builds',
      'Games',
      'Personal Hobbies',
    ],
  };
}

export function buildWebsiteSchema(site: URL | string = SITE_URL) {
  const rootUrl = toSiteUrl('/', site);
  return {
    '@type': 'WebSite',
    '@id': `${rootUrl}#website`,
    url: rootUrl,
    name: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    inLanguage: 'en-AU',
    publisher: { '@id': `${rootUrl}#person` },
  };
}

export function extractDescription(
  excerpt: string | undefined,
  body: string | undefined,
  maxLength = 160
): string {
  const manual = excerpt?.trim();
  if (manual) return manual;

  if (!body) return DEFAULT_DESCRIPTION;

  const cleaned = body
    // Remove MDX imports/exports
    .replace(/^(?:import|export)\s+.*$/gm, '')
    // Remove self-closing JSX/MDX components
    .replace(/<[A-Z][A-Za-z0-9]*\b[^>]*\/>/g, '')
    // Remove paired HTML/JSX tags while keeping inner text
    .replace(/<[^>]+>/g, '')
    // Strip markdown images
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    // Convert markdown links [text](url) -> text
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    // Strip code fences and inline code backticks
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`([^`]+)`/g, '$1')
    // Strip headings, blockquotes, list markers, emphasis
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^>\s?/gm, '')
    .replace(/^[-*+]\s+/gm, '')
    .replace(/[*_~]+/g, '')
    // Collapse whitespace
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleaned) return DEFAULT_DESCRIPTION;
  if (cleaned.length <= maxLength) return cleaned;

  const cut = cleaned.slice(0, maxLength - 1);
  const lastSpace = cut.lastIndexOf(' ');
  const trimmed = lastSpace > maxLength * 0.6 ? cut.slice(0, lastSpace) : cut;
  return `${trimmed.replace(/[,;:\-–—]+$/, '').trim()}…`;
}

export function renderMarkdownForAgents(body: string | undefined): string {
  if (!body) return '';
  return body
    .replace(/^(?:import|export)\s+.*$\n?/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
