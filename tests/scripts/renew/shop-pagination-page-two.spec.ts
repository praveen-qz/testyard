// Case: tests/cases/renew/shop-pagination-page-two.md
import { test, expect } from '@playwright/test';
import { goToProductPage, openShop } from '../../helpers/shop';

test('User can move to the next page of products', { tag: ['@regression', '@shop', '@pagination'] }, async ({ page }) => {
  await openShop(page);
  await expect(page.locator('[data-testid^="shop-page-"]')).toHaveText(['1', '2', '3', '4']);
  await expect(page.getByTestId('product-name').first()).toHaveText('Mechanical Keyboard');

  await goToProductPage(page, 2);
  await expect(page.getByTestId('shop-page-2')).toHaveAttribute('aria-current', 'true');
  await expect(page.getByTestId('product-name')).toHaveText([
    'Clean Code',
    'The Pragmatic Programmer',
    'Testing JavaScript',
    'Working Effectively with Legacy Code',
    'Lessons Learned in Software Testing',
    'Continuous Delivery',
  ]);
});
