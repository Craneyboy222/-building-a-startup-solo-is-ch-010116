/* Analytics utilities */

import { Logger } from './logger';

export function trackEvent(event: string, data: Record<string, unknown>): void {
  try {
    // Simulate sending event to analytics server
    console.log(`Tracking event: ${event}`, data);
  } catch (error) {
    Logger.error('Failed to track event', error);
  }
}

export function logPageView(url: string): void {
  try {
    // Simulate page view logging
    console.log(`Logging page view: ${url}`);
  } catch (error) {
    Logger.error('Failed to log page view', error);
  }
}