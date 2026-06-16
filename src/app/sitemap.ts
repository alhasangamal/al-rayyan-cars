import type { MetadataRoute } from 'next';
import { getAllCars } from '@/lib/cars';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://alrayyan-cars.com';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const cars = await getAllCars();
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${siteUrl}/cars`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${siteUrl}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${siteUrl}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
  ];

  const carRoutes: MetadataRoute.Sitemap = cars.map((car) => ({
    url: `${siteUrl}/cars/${car.id}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: car.status === 'available' ? 0.8 : 0.4,
  }));

  return [...staticRoutes, ...carRoutes];
}
