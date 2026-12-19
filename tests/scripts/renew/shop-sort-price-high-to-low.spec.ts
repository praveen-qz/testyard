// Case: tests/cases/renew/shop-sort-price-high-to-low.md
import { test, expect } from '@playwright/test';
import { listedProducts, openShop, sortProducts } from '../../helpers/shop';

test('Sorting by price high to low lists the most expensive products first', { tag: ['@regression', '@shop', '@search'] }, async ({ page }) => {
  await openShop(page);
  await sortProducts(page, 'Price: high → low');

  const products = await listedProducts(page);
  expect(products).toHaveLength(6);
  expect(products.map(p => p.price)).toEqual([...products.map(p => p.price)].sort((a, b) => b - a));
  expect(products[0]).toEqual({ name: 'Noise-Cancelling Headphones', price: 199 });
  expect(products[5]).toEqual({ name: 'Continuous Delivery', price: 49 });
});
