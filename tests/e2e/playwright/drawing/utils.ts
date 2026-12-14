import { test, expect } from '@playwright/test';

const drawingDoneSelector = '#drawing-test-result';

export const executeTest = (testName) => {
  test(`Execute '${testName}' test`, async ({ page }) => {
    const testFilePath = `drawing/tests/${testName}`;

    page.on('console', message => {
      if (message.type() === 'error') {
        console.error('[Browser console]', message.text());
      }
    });

    page.on('pageerror', error => {
      console.error('[Browser error]', error);
    });

    await page.goto('/?debug&test-run=' + testFilePath);
    await page.waitForSelector(drawingDoneSelector, { state: 'attached', timeout: 30000 });
    const resultElement = page.locator(drawingDoneSelector);
    await expect(resultElement).toHaveText('OK');
  })
}
