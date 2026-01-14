import { BaseScraper } from './base';
import { ScrapedPost } from './types';

export class MockScraper extends BaseScraper {
  async fetchPost(url: string): Promise<ScrapedPost> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    if (url.includes('fail')) {
      throw new Error('Failed to scrape content');
    }

    return {
      url,
      caption: `Scraped content from ${url}`,
      postedAt: new Date().toISOString(),
      metrics: {
        views: Math.floor(Math.random() * 1000000),
        likes: Math.floor(Math.random() * 100000),
        comments: Math.floor(Math.random() * 5000),
        shares: Math.floor(Math.random() * 2000),
      },
      author: {
        handle: 'mock_creator',
        profileUrl: 'https://tiktok.com/@mock_creator',
        followerCount: 500000,
      },
      raw: { mocked: true },
    };
  }

  async fetchProfile(url: string) {
    await new Promise(resolve => setTimeout(resolve, 800));
    return {
      handle: 'mock_creator',
      followerCount: 500000,
      region: 'US'
    };
  }
}
