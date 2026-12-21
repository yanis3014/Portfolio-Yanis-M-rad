import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/projects', '/about', '/contact', ...projects.map(({ slug }) => `/projects/${slug}`)];
  return pages.map((path) => ({ url: `${site.url}${path}`, lastModified: new Date() }));
}
