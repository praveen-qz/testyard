// Case: tests/cases/shop-checkout-places-order.md
import { test, expect } from '@playwright/test';

test('Checkout rejects an invalid email and then places the order', { tag: ['@smoke', '@shop'] }, async ({ page }) => {
  await page.goto('/practice/shop');
  await page.getByTestId('product-card').filter({ hasText: 'Wireless Mouse' }).getByRole('button', { name: 'Add to cart' }).click();
  await expect(page.getByTestId('cart-line')).toContainText('Wireless Mouse');
  await expect(page.getByTestId('total')).toHaveText('$30.49');

  await page.getByRole('button', { name: 'Checkout' }).click();
  const checkout = page.getByRole('dialog', { name: 'Checkout' });
  await checkout.getByLabel('Full name').fill('Test User');
  await checkout.getByLabel('Email').fill('bad');
  await checkout.getByLabel('Address').fill('1 Test Street');
  await checkout.getByRole('button', { name: 'Place order' }).click();
  await expect(checkout.getByTestId('co-msg')).toContainText('Validation failed');
  await expect(checkout.getByTestId('co-msg')).toContainText('customer.email: valid email is required');

  await checkout.getByLabel('Email').fill('buyer@example.com');
  await checkout.getByRole('button', { name: 'Place order' }).click();
  const confirmed = page.getByRole('dialog', { name: 'Order confirmed' });
  await expect(confirmed.getByTestId('order-id')).toHaveText(/^\d+$/);
  await expect(confirmed.getByTestId('order-total')).toHaveText('Total charged: $30.49');

  await confirmed.getByRole('button', { name: 'Done' }).click();
  await expect(confirmed).toBeHidden();
  await expect(page.getByTestId('cart-empty')).toHaveText('Your cart is empty.');
});
