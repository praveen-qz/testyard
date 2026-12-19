// Case: tests/cases/renew/shop-category-filter-electronics.md
import { test, expect } from '@playwright/test';
import { filterCategory, openShop } from '../../helpers/shop';

test('Filtering by category shows only that category', { tag: ['@regression', '@shop', '@search'] }, async ({ page }) => {
  await openShop(page);
  await filterCategory(page, 'Electronics');

  const cards = page.getByTestId('product-card');
  await expect(cards).toHaveCount(6);
  for (const card of await cards.all()) await expect(card).toContainText('Electronics ·');
  await expect(page.locator('[data-testid^="shop-page-"]')).toHaveText(['1']);
});
