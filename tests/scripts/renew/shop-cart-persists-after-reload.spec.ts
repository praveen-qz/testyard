// Case: tests/cases/renew/shop-cart-persists-after-reload.md
import { test, expect } from '@playwright/test';
import { addToCart, cartLine, expectCartTotals, openShop } from '../../helpers/shop';

test('Cart contents and quantities survive a page reload', { tag: ['@regression', '@shop', '@cart'] }, async ({ page }) => {
  await openShop(page);
  await addToCart(page, 'USB-C Hub', 2);
  await addToCart(page, 'Wireless Mouse');
  await expectCartTotals(page, 102.5);

  await page.reload();
  await expect(page.getByTestId('cart-line')).toHaveCount(2);
  await expect(cartLine(page, 'USB-C Hub').getByTestId('qty')).toHaveText('2');
  await expect(cartLine(page, 'Wireless Mouse').getByTestId('qty')).toHaveText('1');
  await expectCartTotals(page, 102.5);
});
