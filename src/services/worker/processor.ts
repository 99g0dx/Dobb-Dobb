import { mainQueue } from '../queue/mockQueue';
import { Job, ScrapeLinkJob } from '../../types/queue';
import { MockScraper } from '../scraper/mockProvider';
import { CampaignService } from '../api/campaigns';

const mockScraper = new MockScraper();

// Registry of scrapers (could be expanded)
const getScraper = (platform: string) => {
  // For Phase 0/1, we just return the mock scraper for all platforms
  return mockScraper;
};

// Job Handler Logic
async function handleScrapeLink(job: ScrapeLinkJob) {
  const { link_id, url, platform } = job.payload;
  console.log(`[Worker] Starting scrape for ${url} (${platform})`);

  try {
    // 1. Update status to processing
    await CampaignService.updateLinkStatus(link_id, 'processing');

    // 2. Perform Scrape
    const scraper = getScraper(platform);
    const result = await scraper.fetchPost(url);

    console.log(`[Worker] Scrape success: ${result.caption.substring(0, 20)}...`);

    // 3. Save Results (In a real app, we'd save the 'result' to competitor_scrape_results table)
    // For MVP Phase 2, check valid result and mark success
    
    // 4. Update status to success
    await CampaignService.updateLinkStatus(link_id, 'succeeded');
    
  } catch (error: any) {
    console.error(`[Worker] Scrape failed for ${link_id}:`, error);
    await CampaignService.updateLinkStatus(link_id, 'failed', error.message);
  }
}

// Initializer
export function initWorker() {
  console.log('[Worker] Initializing worker processors...');
  
  mainQueue.registerHandler('SCRAPE_LINK', async (job: Job) => {
    if (job.type === 'SCRAPE_LINK') {
      await handleScrapeLink(job as ScrapeLinkJob);
    }
  });

  console.log('[Worker] Ready to process jobs.');
}
