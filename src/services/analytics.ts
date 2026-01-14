import { env, isProd } from '../config/env';

type EventName = 
  | 'CAMPAIGN_CREATED'
  | 'DISCOVERY_STARTED'
  | 'BLUEPRINT_EXPORTED'
  | 'SIGNAL_ACTION'
  | 'MARKET_COMPARED';

interface AnalyticsProperties {
  [key: string]: any;
}

class AnalyticsService {
  private initialized = false;

  init() {
    if (this.initialized) return;
    
    if (env.VITE_POSTHOG_KEY && isProd) {
      // Initialize PostHog
      console.log('Initializing PostHog...');
    }
    
    this.initialized = true;
  }

  track(event: EventName, properties?: AnalyticsProperties) {
    if (!this.initialized) this.init();

    // In dev, just log
    if (!isProd) {
      console.debug(`[Analytics] ${event}`, properties);
      return;
    }

    // In prod, send to provider
    // posthog.capture(event, properties);
  }

  identify(userId: string, traits?: AnalyticsProperties) {
    if (!isProd) {
      console.debug(`[Analytics] Identify ${userId}`, traits);
      return;
    }
    // posthog.identify(userId, traits);
  }
}

export const analytics = new AnalyticsService();
