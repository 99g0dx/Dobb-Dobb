import { ScraperProvider, ScrapedPost } from './types';

export abstract class BaseScraper implements ScraperProvider {
  abstract fetchPost(url: string): Promise<ScrapedPost>;

  abstract fetchProfile(url: string): Promise<{
    handle: string;
    followerCount: number;
    region?: string;
  }>;

  protected normalizeHandle(handle: string): string {
    return handle.replace('@', '').trim().toLowerCase();
  }

  protected parseMetric(value: string | number): number {
    if (typeof value === 'number') return value;
    if (!value) return 0;
    
    const clean = value.toLowerCase().replace(/,/g, '');
    if (clean.includes('k')) return parseFloat(clean) * 1000;
    if (clean.includes('m')) return parseFloat(clean) * 1000000;
    return parseFloat(clean) || 0;
  }
}
