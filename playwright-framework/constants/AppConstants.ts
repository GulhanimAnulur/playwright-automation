import path from 'path';

export const AppConstants = {
  DEFAULT_TIMEOUT: 60_000,

  ENVIRONMENTS: {
    QA: 'qa',
    STAGING: 'staging',
    PROD: 'prod',
  },

  BROWSERS: {
    CHROMIUM: 'chromium',
    FIREFOX: 'firefox',
    WEBKIT: 'webkit',
  },

  TAGS: {
    SMOKE: '@smoke',
    REGRESSION: '@regression',
    API: '@api',
    UI: '@ui',
    AUTH: '@auth',
  },

  API_BASE_URLS: {
    HTTPBIN: 'https://httpbin.org',
    DUMMYJSON: 'https://dummyjson.com',
    POSTMAN_ECHO: 'https://postman-echo.com',
    JSONPLACEHOLDER: 'https://jsonplaceholder.typicode.com',
  },

  REPORT_FOLDER: path.join(__dirname, '..', 'playwright-report'),
  TEST_RESULTS_FOLDER: path.join(__dirname, '..', 'test-results'),
  SCREENSHOTS_FOLDER: path.join(__dirname, '..', 'screenshots'),
  VIDEOS_FOLDER: path.join(__dirname, '..', 'videos'),
  TRACES_FOLDER: path.join(__dirname, '..', 'traces'),
  REPORTS_FOLDER: path.join(__dirname, '..', 'reports'),
} as const;
