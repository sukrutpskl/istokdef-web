import { MetadataRoute } from 'next';
import { prisma } from '@/lib/prisma';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://istokdef.org';

  // Static routes
  const staticRoutes = [
    '',
    '/hakkimizda',
    '/yonetim-kurulu',
    '/ilceler',
    '/komisyonlar',
    '/etkinlikler',
    '/duyurular',
    '/galeri',
    '/videolar',
    '/iletisim',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  // Dynamic Announcements
  const announcements = await prisma.announcement.findMany({
    where: { status: 'published' },
    select: { slug: true, updatedAt: true }
  });

  const announcementRoutes = announcements.map((item) => ({
    url: `${baseUrl}/duyurular/${item.slug}`,
    lastModified: item.updatedAt,
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  // Dynamic Events
  const events = await prisma.event.findMany({
    select: { slug: true, updatedAt: true }
  });

  const eventRoutes = events.map((item) => ({
    url: `${baseUrl}/etkinlikler/${item.slug}`,
    lastModified: item.updatedAt,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...announcementRoutes, ...eventRoutes];
}
