import { chromium, webkit, firefox } from 'playwright';

// Global setup for tests

module.exports = async () => {
  // Set up any global configurations or environment variables
  process.env.TEST_URL = 'http://localhost:3000';
};