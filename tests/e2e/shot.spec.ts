import { test } from '@playwright/test';
import path from 'path';
import fs from 'fs';

test('screenshot_test', async ({ page }) => {
  console.log('Navigating to http://localhost:3000...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle', timeout: 30000 });
  
  const screenshotDir = path.resolve(__dirname, '../public/screenshots');
  if (!fs.existsSync(screenshotDir)) {
    fs.mkdirSync(screenshotDir, { recursive: true });
  }
  
  const screenshotPath = path.resolve(screenshotDir, 'main-screen.png');
  await page.screenshot({ path: screenshotPath, fullPage: true });
  console.log(`스크린샷 저장 완료: ${screenshotPath}`);
});
