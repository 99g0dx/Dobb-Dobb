// Link validation and parsing service for competitor links

export interface ValidationResult {
  valid: boolean;
  platform?: 'tiktok' | 'youtube' | 'instagram';
  error?: string;
}

export class LinkValidator {
  /**
   * Validate a single URL and detect its platform
   */
  static validate(url: string): ValidationResult {
    try {
      // Basic URL format validation
      const urlObj = new URL(url);

      // TikTok patterns
      const tiktokPatterns = [
        /tiktok\.com\/@[\w.]+\/video\/\d+/,
        /tiktok\.com\/@[\w.]+\/?$/,
        /tiktok\.com\/music\//,
        /vm\.tiktok\.com\//,
        /vt\.tiktok\.com\//,
      ];

      // YouTube patterns
      const youtubePatterns = [
        /youtube\.com\/watch\?v=[\w-]+/,
        /youtu\.be\/[\w-]+/,
        /youtube\.com\/@[\w]+/,
        /youtube\.com\/c\/[\w-]+/,
        /youtube\.com\/channel\/[\w-]+/,
        /youtube\.com\/shorts\/[\w-]+/,
      ];

      // Instagram patterns
      const instagramPatterns = [
        /instagram\.com\/reel\/[\w-]+/,
        /instagram\.com\/p\/[\w-]+/,
        /instagram\.com\/[\w.]+\/?$/,
        /instagr\.am\/p\/[\w-]+/,
      ];

      // Check platform
      if (tiktokPatterns.some(p => p.test(url))) {
        return { valid: true, platform: 'tiktok' };
      }

      if (youtubePatterns.some(p => p.test(url))) {
        return { valid: true, platform: 'youtube' };
      }

      if (instagramPatterns.some(p => p.test(url))) {
        return { valid: true, platform: 'instagram' };
      }

      return {
        valid: false,
        error: 'URL must be from TikTok, YouTube, or Instagram'
      };

    } catch (error) {
      return {
        valid: false,
        error: 'Invalid URL format'
      };
    }
  }

  /**
   * Parse multiple links from input text (supports newlines and commas)
   */
  static parseLinks(input: string): string[] {
    // Split by newlines and commas, trim whitespace, filter empty
    const links = input
      .split(/[\n,]/)
      .map(l => l.trim())
      .filter(l => l.length > 0);

    return links;
  }

  /**
   * Normalize URL for deduplication (remove query params, trailing slashes)
   */
  static normalizeUrl(url: string): string {
    try {
      const urlObj = new URL(url);
      // Keep only protocol, host, and pathname
      const normalized = `${urlObj.protocol}//${urlObj.host}${urlObj.pathname}`;
      // Remove trailing slash
      return normalized.replace(/\/$/, '');
    } catch (error) {
      return url;
    }
  }

  /**
   * Validate and parse multiple links
   * Returns valid links with their platforms, and invalid links with errors
   */
  static validateBatch(input: string): {
    valid: Array<{ url: string; platform: 'tiktok' | 'youtube' | 'instagram' }>;
    invalid: Array<{ url: string; error: string }>;
  } {
    const links = this.parseLinks(input);
    const valid: Array<{ url: string; platform: 'tiktok' | 'youtube' | 'instagram' }> = [];
    const invalid: Array<{ url: string; error: string }> = [];

    links.forEach(url => {
      const result = this.validate(url);
      if (result.valid && result.platform) {
        valid.push({ url: this.normalizeUrl(url), platform: result.platform });
      } else {
        invalid.push({ url, error: result.error || 'Invalid URL' });
      }
    });

    return { valid, invalid };
  }
}
