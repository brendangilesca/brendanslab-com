export function getTagPillClass(tag: string): string {
  switch (tag) {
    case 'Projects':
      return 'pill-projects';
    case 'Builds':
      return 'pill-builds';
    case 'Experiments':
      return 'pill-experiments';
    case 'Code & AI':
      return 'pill-code';
    case 'Games':
      return 'pill-games';
    case 'Hobbies':
      return 'pill-hobbies';
    case 'Notes':
    default:
      return 'pill-notes';
  }
}

export function formatLongDate(date: Date): string {
  return date.toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function estimateReadTime(body: string | undefined): string {
  const words = (body ?? '').trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.round(words / 220));
  return `${mins} min read`;
}

export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (!path || path === '/') return `${base}/`;
  if (path.startsWith('/#')) return `${base}/${path.slice(1)}`;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
