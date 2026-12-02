import { test, expect } from '@playwright/test';

test.describe('Mouse actions', { tag: ['@regression', '@mouse'] }, () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/practice/mouse');
  });

  test('Double click copies Field 1 into Field 2', async ({ page }) => {
    await page.getByLabel('Field 1').fill('Copy me');
    await page.getByRole('button', { name: 'Double-click me' }).click();
    await expect(page.getByLabel('Field 2')).toHaveValue('');

    await page.getByRole('button', { name: 'Double-click me' }).dblclick();
    await expect(page.getByLabel('Field 2')).toHaveValue('Copy me');
  });

  test('Right click opens a context menu whose action is reported', async ({ page }) => {
    const menu = page.getByRole('menu');
    await page.getByTestId('context-area').click({ button: 'right' });
    await expect(menu.getByRole('menuitem')).toHaveText(['Rename', 'Duplicate', 'Delete']);

    await menu.getByRole('menuitem', { name: 'Rename' }).click();
    await expect(page.getByTestId('context-out')).toHaveText('Action: Rename');
    await expect(menu).toHaveCount(0);
  });

  test('Press and hold completes only after two seconds', async ({ page }) => {
    const status = page.getByTestId('hold-out');
    await page.getByTestId('hold').hover();

    await page.mouse.down();
    await expect(status).toHaveText('Hold status: holding…');
    await page.mouse.up();
    await expect(status).toHaveText('Hold status: released too early');

    await page.mouse.down();
    await expect(status).toHaveText('Hold status: completed ✔');
    await page.mouse.up();
    await expect(status).toHaveText('Hold status: completed ✔');
  });
});
