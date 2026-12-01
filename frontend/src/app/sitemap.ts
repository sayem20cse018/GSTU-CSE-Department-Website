import type { MetadataRoute } from 'next';

const BASE = 'https://cse-department-gstu.vercel.app';

/** Fetch a list from the backend, returns [] on error */
async function fetchList(path: string): Promise<{ slug?: string; id?: string; updatedAt?: string }[]> {
  try {
    const api = process.env.BACKEND_URL ?? process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api';
    const r = await fetch(`${api}${path}`, { next: { revalidate: 3600 } });
    if (!r.ok) return [];
    const d = await r.json() as { data?: unknown[] };
    return Array.isArray(d.data) ? d.data as { slug?: string; id?: string; updatedAt?: string }[] : [];
  } catch { return []; }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  // ── Static pages ──────────────────────────────────────────────────────────
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE,                              lastModified: now, changeFrequency: 'daily',   priority: 1.0 },
    { url: `${BASE}/about`,                   lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/about/history`,           lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/about/vision`,            lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/about/chairman`,          lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/about/administration`,    lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/academics`,               lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/academics/bsc`,           lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/academics/msc`,           lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/academics/mphil`,         lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/academics/phd`,           lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/academics/resources`,     lastModified: now, changeFrequency: 'weekly',  priority: 0.6 },
    { url: `${BASE}/faculty`,                 lastModified: now, changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${BASE}/faculty/ex_chairman`,     lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/faculty/on_leave`,        lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/officer_staff`,           lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/news`,                    lastModified: now, changeFrequency: 'daily',   priority: 0.9 },
    { url: `${BASE}/events`,                  lastModified: now, changeFrequency: 'daily',   priority: 0.9 },
    { url: `${BASE}/achievements`,            lastModified: now, changeFrequency: 'weekly',  priority: 0.7 },
    { url: `${BASE}/gallery`,                 lastModified: now, changeFrequency: 'weekly',  priority: 0.7 },
    { url: `${BASE}/research`,                lastModified: now, changeFrequency: 'weekly',  priority: 0.7 },
    { url: `${BASE}/research/publications`,   lastModified: now, changeFrequency: 'weekly',  priority: 0.6 },
    { url: `${BASE}/research/yearbook`,       lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/alumni`,                  lastModified: now, changeFrequency: 'weekly',  priority: 0.7 },
    { url: `${BASE}/alumni/register`,         lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE}/clubs`,                   lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/admissions`,              lastModified: now, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${BASE}/admissions/undergraduate`,lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/admissions/graduate`,     lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/notices`,                 lastModified: now, changeFrequency: 'daily',   priority: 0.8 },
    { url: `${BASE}/forms`,                   lastModified: now, changeFrequency: 'weekly',  priority: 0.6 },
    { url: `${BASE}/contact`,                 lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE}/search`,                  lastModified: now, changeFrequency: 'weekly',  priority: 0.5 },
    { url: `${BASE}/students`,                lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
  ];

  // ── Dynamic pages — faculty profiles ─────────────────────────────────────
  const facultyList = await fetchList('/faculty');
  const facultyPages: MetadataRoute.Sitemap = facultyList
    .filter(f => f.slug || f.id)
    .map(f => ({
      url: `${BASE}/faculty/${f.slug ?? f.id}`,
      lastModified: f.updatedAt ? new Date(f.updatedAt) : now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }));

  // ── Dynamic pages — news articles ─────────────────────────────────────────
  const newsList = await fetchList('/news?isPublished=true&limit=100');
  const newsPages: MetadataRoute.Sitemap = newsList
    .filter(n => n.slug)
    .map(n => ({
      url: `${BASE}/news/${n.slug}`,
      lastModified: n.updatedAt ? new Date(n.updatedAt) : now,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    }));

  // ── Dynamic pages — events ────────────────────────────────────────────────
  const eventsList = await fetchList('/events?isPublished=true&limit=100');
  const eventPages: MetadataRoute.Sitemap = eventsList
    .filter(e => e.slug)
    .map(e => ({
      url: `${BASE}/events/${e.slug}`,
      lastModified: e.updatedAt ? new Date(e.updatedAt) : now,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    }));

  // ── Dynamic pages — gallery albums ────────────────────────────────────────
  const galleryList = await fetchList('/gallery?isPublished=true&limit=100');
  const galleryPages: MetadataRoute.Sitemap = galleryList
    .filter(g => g.slug)
    .map(g => ({
      url: `${BASE}/gallery/${g.slug}`,
      lastModified: g.updatedAt ? new Date(g.updatedAt) : now,
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    }));

  // ── Dynamic pages — clubs ─────────────────────────────────────────────────
  const clubsList = await fetchList('/clubs?limit=50');
  const clubPages: MetadataRoute.Sitemap = clubsList
    .filter(c => c.slug)
    .map(c => ({
      url: `${BASE}/clubs/${c.slug}`,
      lastModified: c.updatedAt ? new Date(c.updatedAt) : now,
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    }));

  // ── Dynamic pages — achievements ──────────────────────────────────────────
  const achievementsList = await fetchList('/achievements?isPublished=true&limit=100');
  const achievementPages: MetadataRoute.Sitemap = achievementsList
    .filter(a => a.id)
    .map(a => ({
      url: `${BASE}/achievements/${a.id}`,
      lastModified: a.updatedAt ? new Date(a.updatedAt) : now,
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    }));

  return [
    ...staticPages,
    ...facultyPages,
    ...newsPages,
    ...eventPages,
    ...galleryPages,
    ...clubPages,
    ...achievementPages,
  ];
}
