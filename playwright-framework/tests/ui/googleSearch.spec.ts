import { test, expect } from '../../fixtures/testFixtures';
import { AppConstants } from '../../constants/AppConstants';
import searchData from '../../test-data/googleSearchData.json';

test.describe('Google Search', { tag: AppConstants.TAGS.UI }, () => {

  test('should search and display results @smoke', async ({ googlePage, page }) => {

    await googlePage.navigateToGoogle();

    await googlePage.searchForText(searchData.searchQuery);

    await googlePage.verifySearchResults(searchData.searchQuery);

    const onCaptchaPage = await page
      .getByText(/unusual traffic|not a robot/i)
      .first()
      .isVisible()
      .catch(() => false);

    if (!onCaptchaPage) {

      await expect(page).toHaveTitle(
        new RegExp(searchData.expectedResultKeyword, 'i')
      );

      await expect(page.locator('body')).toContainText(
        searchData.expectedResultKeyword,
        {
          ignoreCase: true,
        }
      );
    }

  });

});