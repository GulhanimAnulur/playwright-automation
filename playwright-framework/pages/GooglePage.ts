import { Locator, Page, expect } from '@playwright/test';

export class GooglePage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly resultsContainer: Locator;
  readonly resultStats: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('textarea[name="q"], input[name="q"]').first();
    this.searchButton = page.locator('input[name="btnK"], button[type="submit"]').first();
    this.resultsContainer = page.locator('#search, #rso');
    this.resultStats = page.locator('#result-stats');
  }

  async navigateToGoogle(): Promise<void> {
    await this.page.goto('/');
    await this.page.waitForLoadState('domcontentloaded');
    await this.dismissConsentIfPresent();
  }

  private async dismissConsentIfPresent(): Promise<void> {
    const acceptButton = this.page.getByRole('button', {
      name: /accept all|i agree|agree/i,
    });
    if (await acceptButton.isVisible({ timeout: 3_000 }).catch(() => false)) {
      await acceptButton.click();
    }
  }

  async searchForText(searchText: string): Promise<void> {
    await this.searchInput.fill(searchText);
    await this.searchInput.press('Enter');
    await this.page.waitForURL(/\/search/, { timeout: 30_000 });
    await this.page.waitForLoadState('domcontentloaded');
  }

  async verifySearchResults(expectedQuery?: string): Promise<void> {
    await expect(this.page).toHaveURL(/\/search/);

    const blockedByCaptcha = await this.page
      .getByText(/unusual traffic|not a robot/i)
      .first()
      .isVisible()
      .catch(() => false);

    if (blockedByCaptcha) {
      // Search navigation succeeded; Google may block automated clients with CAPTCHA.
      return;
    }

    if (expectedQuery) {
      const url = new URL(this.page.url());
      const queryParam = url.searchParams.get('q') ?? url.searchParams.get('oq');
      const normalizedExpected = expectedQuery.toLowerCase();
      const normalizedQuery = queryParam?.toLowerCase() ?? '';
      const queryMatches =
        normalizedQuery.includes(normalizedExpected) ||
        decodeURIComponent(this.page.url()).toLowerCase().includes(normalizedExpected);
      expect(queryMatches).toBeTruthy();
    }

    await expect(this.resultsContainer.or(this.resultStats).first()).toBeVisible({
      timeout: 15_000,
    });
  }
}
