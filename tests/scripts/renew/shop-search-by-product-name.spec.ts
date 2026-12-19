// Case: tests/cases/renew/shop-search-by-product-name.md
import { test, expect } from '@playwright/test';
import { openShop, searchProducts } from '../../helpers/shop';

test('Product search matches words in the product name', { tag: ['@regression', '@shop', '@search'] }, async ({ page }) => {
  await openShop(page);
  await searchProducts(page, 'code');
  await expect(page.getByTestId('product-name')).toHaveText(['Clean Code', 'Working Effectively with Legacy Code']);
});
