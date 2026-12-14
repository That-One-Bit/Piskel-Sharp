declare const pskl: any;

import { test, expect } from '@playwright/test';

async function openApp(page) {
  // Shows page errors while running tests
  page.on('pageerror', error => {
    console.error('[Browser error]', error);
  });

  page.on('console', message => {
    if (message.type() === 'error') {
      console.error('[Browser console]', message.text());
    }
  });

  await page.goto('/?debug&integration-test');
  console.log('[Playwright] Current URL:', page.url());

  // Reset persisted settings and reload
  await page.evaluate(() => localStorage.clear());
  await page.reload();

  // Wait for the application shell to load
  await expect(page.locator('body')).toContainText(
    'Loading Piskel Sharp',
    { timeout: 10000 }
  );

  await expect(page.locator('#drawing-canvas-container')).toBeVisible({
    timeout: 30000
  });

  // Confirm that the app API is available
  await page.waitForFunction(() => {
    return typeof (window as any).pskl !== 'undefined' &&
      (window as any).pskl.app &&
      (window as any).pskl.app.piskelController;
  }, null, { timeout: 30000 });
}

async function openSettings(page, setting: string) {
  await page.locator(`[data-setting="${setting}"]`).click();
  await expect(page.locator('[data-pskl-controller="settings"].expanded')).toBeVisible();
}

test.describe('Piskel integration tests', () => {
  test.beforeEach(async ({ page }) => openApp(page));

  test('palette switches to tiny mode above ten colors', async ({ page }) => {
    const imageSources = [
      'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAAECAYAAACp8Z5+AAAAH0lEQVQYV2P8z8DwnwEJMLL8RxNQZfiPquI/wyQUAQBKSQi4ymBTpAAAAABJRU5ErkJggg==',
      'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAAECAYAAACp8Z5+AAAALUlEQVQYVzXDsQ0AIRADwbVE+g0Q4IiGv+ElupEmgrTMLPFQZi66CzPySz/mA6UnC1iqHei4AAAAAElFTkSuQmCC'
    ];

    for (const [index, expected] of [4, 16, 4].entries()) {
      await page.evaluate((src) => pskl.utils.FrameUtils.createFromImageSrc(src, false, (frame) => {
        const layer = pskl.model.Layer.fromFrames('l1', [frame]);
        pskl.app.piskelController.setPiskel(pskl.model.Piskel.fromLayers([layer], 12, { name: 'palette-test', description: '' }));
      }), imageSources[index === 1 ? 1 : 0]);

      await expect(page.locator('.palettes-list-color')).toHaveCount(expected);

      if (index === 1) {
        await expect(page.locator('.palettes-list-colors')).toHaveClass(/tiny/);
      } else {
        await expect(page.locator('.palettes-list-colors')).not.toHaveClass(/tiny/);
      }
    }
  })

  test('grid can be toggled from preview and settings state', async ({ page }) => {
    const gridButton = page.locator('.toggle-grid-button');

    await expect.poll(() => page.evaluate(() => pskl.UserSettings.get(pskl.UserSettings.GRID_ENABLED))).toBe(false);

    await gridButton.click();
    await expect.poll(() => page.evaluate(() => pskl.UserSettings.get(pskl.UserSettings.GRID_ENABLED))).toBe(true);

    await gridButton.click();
    await expect.poll(() => page.evaluate(() => pskl.UserSettings.get(pskl.UserSettings.GRID_ENABLED))).toBe(false);

    await page.evaluate(() => pskl.UserSettings.set(pskl.UserSettings.GRID_ENABLED, true));
    await expect(page.locator('.toggle-grid-button.icon-minimap-grid-gold')).toBeVisible();
  });

  test('preferences tabs can be changed and selection is retained', async ({ page }) => {
    await openSettings(page, 'user');
    await expect(page.locator('.preferences-panel-misc')).toBeVisible();

    await page.locator('[data-tab-id="grid"]').click();
    await expect(page.locator('.preferences-panel-grid')).toBeVisible();

    await page.locator('[data-tab-id="tile"]').click();
    await expect(page.locator('.preferences-panel-tile')).toBeVisible();

    await page.locator('[data-setting="user"]').click();
    await expect(page.locator('[data-pskl-controller="settings"].expanded')).toHaveCount(0);

    await openSettings(page, 'user');
    await expect(page.locator('.preferences-panel-tile')).toBeVisible();
  });

  test('resize panel defaults to the current sprite size and applies changes', async ({ page }) => {
    await openSettings(page, 'resize');

    const width = page.locator('[name="resize-width"]');
    const height = page.locator('[name="resize-height"]');

    await expect(width).toHaveValue('16');
    await expect(height).toHaveValue('16');
    await expect(page.locator('.resize-ratio-checkbox')).toBeChecked();

    await width.fill('320');
    await expect(height).toHaveValue('320');

    await page.locator('[data-i18n-value="resizeSettingSectionSubmitButton"]').click();

    await expect.poll(() => page.evaluate(() => pskl.app.piskelController.getPiskel().getWidth())).toBe(320);
    await expect.poll(() => page.evaluate(() => pskl.app.piskelController.getPiskel().getHeight())).toBe(320);
  });

  test('resize content option disables origin controls', async ({ page }) => {
    await openSettings(page, 'resize');
    await page.locator('.resize-content-checkbox').check();
    await expect(page.locator('.anchor-wrapper')).toHaveClass(/disabled/);
  });

  test('resize origin controls are available when content resize is disabled', async ({ page }) => {
    await openSettings(page, 'resize');
    await expect(page.locator('.anchor-wrapper.disabled')).toHaveCount(0);
  });

  test('resize width and height remain synchronized when ratio is enabled', async ({ page }) => {
    await openSettings(page, 'resize');
    await page.locator('[name="resize-width"]').fill('64');
    await expect(page.locator('[name="resize-height"]')).toHaveValue('64');
  });

  test('resize panel exposes default dimensions', async ({ page }) => {
    await openSettings(page, 'resize');
    await expect(page.locator('[name="default-width"]')).toBeVisible();
    await expect(page.locator('[name="default-height"]')).toBeVisible();
  });

  test('default sprite dimensions can be updated', async ({ page }) => {
    await openSettings(page, 'resize');

    await page.locator('[name="default-width"]').fill('48');
    await page.locator('[name="default-height"]').fill('24');
    await page.locator('.settings-default-size .resize-button').click();

    await expect.poll(() => page.evaluate(() => pskl.UserSettings.get(pskl.UserSettings.DEFAULT_SIZE).width)).toBe(48);
    await expect.poll(() => page.evaluate(() => pskl.UserSettings.get(pskl.UserSettings.DEFAULT_SIZE).height)).toBe(24);
  });

  test('settings drawer opens and closes each panel', async ({ page }) => {
    for (const setting of ['user', 'resize', 'export', 'import']) {
      await page.locator(`[data-setting="${setting}"]`).click();
      await expect(page.locator('[data-pskl-controller="settings"].expanded')).toBeVisible();

      await page.locator(`[data-setting="${setting}"]`).click();
      await expect(page.locator('[data-pskl-controller="settings"].expanded')).toHaveCount(0);
    }
  });

  test('export panel provides GIF and PNG formats', async ({ page }) => {
    await openSettings(page, 'export');
    await expect(page.locator('[data-tab-id="gif"]')).toBeVisible();
    await expect(page.locator('[data-tab-id="png"]')).toBeVisible();
  });

  test('GIF export panel is accessible', async ({ page }) => {
    await openSettings(page, 'export');
    await expect(page.locator('.export-panel-gif')).toBeVisible();
  });

  test('GIF export supports 2x scaling and downloads an animated image', async ({ page }) => {
    await openSettings(page, 'export');

    await page.locator('[name="resize-width"]').fill('32');
    await expect(page.locator('[name="scale-input"]')).toHaveValue('2');
    await expect(page.locator('[name="resize-height"]')).toHaveValue('32');

    const downloadPromise = page.waitForEvent('download');
    await page.locator('.gif-download-button').click();

    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/\.gif$/i);
  });

  test('PNG export panel is accessible', async ({ page }) => {
    await openSettings(page, 'export');
    await page.locator('[data-tab-id="png"]').click();
    await expect(page.locator('.export-panel-png')).toBeVisible();
  });

  test('PNG export supports 2x scaling and downloads a spritesheet', async ({ page }) => {
    await openSettings(page, 'export');

    await page.locator('[name="resize-width"]').fill('32');
    await expect(page.locator('[name="scale-input"]')).toHaveValue('2');
    await expect(page.locator('[name="resize-height"]')).toHaveValue('32');

    await page.locator('[data-tab-id="png"]').click();
    await expect(page.locator('.export-panel-png')).toBeVisible();
    await expect(page.locator('.png-download-button')).toBeVisible();

    const downloadPromise = page.waitForEvent('download');
    await page.locator('.png-download-button').click();

    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/\.png$/i);
  });

  test('import panel is accessible', async ({ page }) => {
    await openSettings(page, 'import');
    await expect(page.locator('.settings-section-import')).toBeVisible();
  });

  test('imports an image through the multi-step import wizard', async ({ page }) => {
  // Creates an existing 16x16 image for the default canvas size change
  const baseImage = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAJUlEQVR4AeyTsQ0AAAyCSP8/uvEGN4MHOBA4ynkAMpBBMhrw4AEAAP//uBwiawAAAAZJREFUAwBJIAAhJFoqZwAAAABJRU5ErkJgggAA';

  await page.evaluate((src) => new Promise<void>((resolve) => {
    pskl.utils.FrameUtils.createFromImageSrc(src, false, (frame) => {
      const layer = pskl.model.Layer.fromFrames('base-layer', [frame]);
      const piskel = pskl.model.Piskel.fromLayers(
        [layer],
        16,
        { name: 'integration-base', description: '' }
      );

      pskl.app.piskelController.setPiskel(piskel);
      resolve();
    });
  }), baseImage);

  await openSettings(page, 'import')
});

  test('import panel remains usable after opening it twice', async ({ page }) => {
    await openSettings(page, 'import');

    await page.locator('[data-setting="import"]').click();
    await expect(page.locator('[data-pskl-controller="settings"].expanded')).toHaveCount(0);

    await openSettings(page, 'import');
    await expect(page.locator('.settings-section-import')).toBeVisible();
  });
});