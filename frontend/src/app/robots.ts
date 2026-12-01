import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/', '/student/'],
      },
    ],
    sitemap: 'https://cse-department-gstu.vercel.app/sitemap.xml',
  };
}
