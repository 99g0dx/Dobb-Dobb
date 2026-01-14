export interface ScrapedPost {
  url: string;
  caption: string;
  postedAt: string;
  metrics: {
    views: number;
    likes: number;
    comments: number;
    shares: number;
  };
  author: {
    handle: string;
    profileUrl: string;
    followerCount?: number;
  };
  raw: any;
}

export interface ScraperProvider {
  /**
   * Fetches data for a single post URL.
   */
  fetchPost(url: string): Promise<ScrapedPost>;

  /**
   * Fetches profile details for a given handle/url.
   */
  fetchProfile(url: string): Promise<{
    handle: string;
    followerCount: number;
    region?: string;
  }>;
}
