// Case: tests/cases/renew/shop-order-confirmation-empties-cart.md
import { test, expect } from '@playwright/test';
import { addToCart, expectCartTotals, expectedShipping, openShop, placeOrder } from '../../helpers/shop';
import { formatMoney } from '../../helpers/money';

test('A placed order shows the charged total and empties the cart', { tag: ['@smoke', '@shop', '@checkout'] }, async ({ page }) => {
  const subtotal = 24.5 + 39;
  await openShop(page);
  await addToCart(page, 'Wireless Mouse');
  await addToCart(page, 'USB-C Hub');
  await expectCartTotals(page, subtotal);

  const { dialog } = await placeOrder(page);
  await expect(dialog.getByTestId('order-total')).toHaveText(`Total charged: ${formatMoney(subtotal + expectedShipping(subtotal))}`);

  await dialog.getByRole('button', { name: 'Done' }).click();
  await expect(dialog).toBeHidden();
  await expect(page.getByTestId('cart-empty')).toHaveText('Your cart is empty.');
});
