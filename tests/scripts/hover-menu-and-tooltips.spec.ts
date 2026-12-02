import { test, expect } from '@playwright/test';

test.describe('Hover content', { tag: ['@regression', '@hover'] }, () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/practice/hover');
  });

  test('Submenu opens on hover and its item can be clicked', async ({ page }) => {
    const laptops = page.getByTestId('menu-laptops');
    await expect(laptops).toBeHidden();

    await page.getByTestId('hover-products').hover();
    await laptops.click();
    await expect(page.getByTestId('hover-out')).toHaveText('Clicked: Laptops');
  });

  test('User caption is shown only while its avatar is hovered', async ({ page }) => {
    const caption = page.getByTestId('caption-2');
    await expect(caption).toBeHidden();

    await page.getByTestId('avatar-2').hover();
    await expect(caption).toBeVisible();
    await expect(caption).toContainText('name: Liam');
    await expect(page.getByTestId('caption-1')).toBeHidden();

    await page.getByTestId('page-title').hover();
    await expect(caption).toBeHidden();
  });

  test('Tooltip appears on hover and on keyboard focus', async ({ page }) => {
    // Tooltips are revealed through opacity, which toBeVisible() ignores.
    const saveTip = page.getByTestId('tip-save-tip');
    await expect(saveTip).toHaveCSS('opacity', '0');
    await page.getByTestId('tip-save').hover();
    await expect(saveTip).toHaveCSS('opacity', '1');
    await expect(saveTip).toHaveText('Saves your work');

    const deleteTip = page.getByTestId('tip-delete-tip');
    await expect(deleteTip).toHaveCSS('opacity', '0');
    await page.getByTestId('tip-delete').focus();
    await expect(deleteTip).toHaveCSS('opacity', '1');
    await expect(deleteTip).toHaveText('This cannot be undone');
  });
});
