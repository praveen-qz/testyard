import { test, expect } from '@playwright/test';

test.describe('New windows', { tag: ['@regression', '@windows'] }, () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/practice/frames');
  });

  test('Link opens the child page in a new tab and leaves the parent in place', async ({ page, context }) => {
    const opened = context.waitForEvent('page');
    await page.getByRole('link', { name: 'Open new tab' }).click();
    const tab = await opened;

    await expect(tab).toHaveURL(/\/practice\/window-child$/);
    await expect(tab.getByRole('heading', { name: 'I am the new window' })).toBeVisible();
    await expect(page).toHaveURL(/\/practice\/frames$/);

    await tab.close();
    await expect(page.getByTestId('page-title')).toHaveText('iFrames & windows');
  });

  test('Popup window can be closed with its own button', async ({ page }) => {
    const opened = page.waitForEvent('popup');
    await page.getByRole('button', { name: 'Open popup' }).click();
    const popup = await opened;
    await expect(popup.getByTestId('child-text')).toHaveText('This is the child window content.');

    const closed = popup.waitForEvent('close');
    await popup.getByRole('button', { name: 'Close window' }).click();
    await closed;
    await expect(page.getByTestId('page-title')).toHaveText('iFrames & windows');
  });
});
