import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import { ConfigReader } from './utils/ConfigReader';
import { AppConstants } from './constants/AppConstants';

dotenv.config({ path: path.resolve(__dirname, '.env') });

const configReader = new ConfigReader();
const headless = process.env.HEADLESS !== 'false';

export default defineConfig({
  testDir: './tests',
  globalTeardown: require.resolve('./globalTeardown'),
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 2 : undefined,
  timeout: AppConstants.DEFAULT_TIMEOUT,
  expect: {
    timeout: 10_000,
  },
  reporter: [
    ['html', { outputFolder: AppConstants.REPORT_FOLDER, open: 'never' }],
    ['list'],
  ],
  outputDir: AppConstants.TEST_RESULTS_FOLDER,
  use: {
    baseURL: configReader.getBaseUrl(),
    headless,
    screenshot: 'only-on-failure',
    video: {
      mode: configReader.getVideoMode(),
      size: { width: 1280, height: 720 },
    },
    trace: 'retain-on-failure',
    viewport: { width: 1280, height: 720 },
    locale: 'en-US',
    timezoneId: 'America/New_York',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    // launchOptions: { slowMo: 500 },
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
