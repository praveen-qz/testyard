// Case: tests/cases/renew/shop-oversell-blocked.md
import { test, expect } from '@playwright/test';
import { addToCart, openCheckout, openShop, placeOrder, setQuantity, submitCheckout } from '../../helpers/shop';

test('Checkout refuses to sell more units than are in stock', { tag: ['@regression', '@shop', '@inventory'] }, async ({ page }) => {
  await openShop(page);
  await addToCart(page, 'Mechanical Keyboard', 4);

  const checkout = await openCheckout(page);
  await submitCheckout(page);
  await expect(checkout).toContainText('Not enough stock for Mechanical Keyboard');
  await expect(page.getByRole('dialog', { name: 'Order confirmed' })).toHaveCount(0);

  await checkout.getByRole('button', { name: 'Cancel' }).click();
  await expect(checkout).toBeHidden();
  await setQuantity(page, 'Mechanical Keyboard', 3);
  const { orderId } = await placeOrder(page);
  expect(orderId).toBeGreaterThan(0);
});
