
import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://gurukulolympiad.edu.in';
  const lastModified = new Date();

  const routes = [
    '',
    '/about',
    '/olympiads',
    '/syllabus',
    '/resources',
    '/schools',
    '/mentorship',
    '/results',
    '/faq',
    '/registration',
    '/contact',
    '/creative',
    '/awards',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  return routes;
}
