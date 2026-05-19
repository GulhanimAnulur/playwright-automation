import { Page } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { AppConstants } from '../constants/AppConstants';

export class ScreenshotUtil {
  static async capture(page: Page, name = 'screenshot'): Promise<string> {
    const folder = AppConstants.SCREENSHOTS_FOLDER;
    if (!fs.existsSync(folder)) {
      fs.mkdirSync(folder, { recursive: true });
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filePath = path.join(folder, `${name}-${timestamp}.png`);
    await page.screenshot({ path: filePath, fullPage: true });
    return filePath;
  }
}
