// Case: tests/cases/renew/shop-cart-quantity-remove-totals.md
import { test, expect } from '@playwright/test';
import { addToCart, cartLine, expectCartTotals, openShop, removeFromCart, setQuantity } from '../../helpers/shop';

test('Cart totals and shipping follow quantity changes and removals', { tag: ['@smoke', '@shop', '@cart'] }, async ({ page }) => {
  await openShop(page);
  await addToCart(page, 'Wireless Mouse');
  await addToCart(page, 'USB-C Hub');
  await addToCart(page, 'Webcam 1080p');
  await expectCartTotals(page, 123.4);

  await setQuantity(page, 'Wireless Mouse', 2);
  await expectCartTotals(page, 147.9);

  await removeFromCart(page, 'Webcam 1080p');
  await removeFromCart(page, 'USB-C Hub');
  await expect(page.getByTestId('cart-line')).toHaveCount(1);
  await expect(cartLine(page, 'Wireless Mouse').getByTestId('qty')).toHaveText('2');
  await expectCartTotals(page, 49);
});
