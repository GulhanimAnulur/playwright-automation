import { test as base } from '@playwright/test';
import { GooglePage } from '../pages/GooglePage';

type TestFixtures = {
  googlePage: GooglePage;
};

export const test = base.extend<TestFixtures>({
  googlePage: async ({ page }, use) => {
    const googlePage = new GooglePage(page);
    await use(googlePage);
  },
});

export { expect } from '@playwright/test';
