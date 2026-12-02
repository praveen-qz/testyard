import { test, expect } from '@playwright/test';

test.describe('Sliders', { tag: ['@regression', '@sliders'] }, () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/practice/sliders');
  });

  test('Volume label follows the slider when it is moved with the arrow keys', async ({ page }) => {
    const volume = page.getByTestId('volume');
    const label = page.getByTestId('volume-out');
    await expect(label).toHaveText('30');

    await volume.press('ArrowRight');
    await expect(label).toHaveText('31');

    for (let i = 31; i < 70; i++) await volume.press('ArrowRight');
    await expect(volume).toHaveValue('70');
    await expect(label).toHaveText('70');
  });

  test('Price range handles cannot cross each other', async ({ page }) => {
    const range = page.getByTestId('price-out');
    await expect(range).toHaveText('$200 – $800');

    // Pushing the minimum past the maximum drags the maximum along.
    await page.getByLabel('Minimum price').press('End');
    await expect(range).toHaveText('$1000 – $1000');

    // And the other way round.
    await page.getByLabel('Maximum price').press('Home');
    await expect(range).toHaveText('$0 – $0');
  });
});
