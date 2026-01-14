export type JobType = 'SCRAPE_LINK' | 'REFRESH_PROFILE' | 'CALCULATE_SCORE';

export interface BaseJob {
  id: string;
  type: JobType;
  created_at: string;
}

export interface ScrapeLinkJob extends BaseJob {
  type: 'SCRAPE_LINK';
  payload: {
    link_id: string;
    url: string;
    platform: 'tiktok' | 'instagram' | 'youtube';
  };
}

export interface RefreshProfileJob extends BaseJob {
  type: 'REFRESH_PROFILE';
  payload: {
    creator_id: string;
    handle: string;
    platform: 'tiktok' | 'instagram' | 'youtube';
  };
}

export type Job = ScrapeLinkJob | RefreshProfileJob;

export interface QueueOptions {
  concurrency: number;
}
