import { expect, type Page } from '@playwright/test';
import { formatMoney, parseMoney } from './money';

/** Business rule: orders under $75 pay a flat $5.99 shipping fee. */
export const FREE_SHIPPING_FROM = 75;
export const SHIPPING_FEE = 5.99;

export type Customer = { name: string; email: string; address: string };
export const DEFAULT_CUSTOMER: Customer = { name: 'Test User', email: 'buyer@example.com', address: '1 Test Street' };

/** Opens /practice/shop and waits for the product grid. */
export async function openShop(page: Page) {
  await page.goto('/practice/shop');
  await expect(page.getByTestId('product-card').first()).toBeVisible();
}

export type SortOption = 'Sort: featured' | 'Price: low → high' | 'Price: high → low' | 'Top rated' | 'Name A–Z';
export type ShopCategory = 'All categories' | 'Electronics' | 'Books' | 'Home' | 'Clothing';

/** Waits for the next product-list API response triggered by `action`. */
async function reloadingProducts(page: Page, action: () => Promise<unknown>) {
  const loaded = page.waitForResponse(r => r.url().includes('/api/products') && r.ok());
  await action();
  await loaded;
}

/** Types in "Search products…" and waits for the list to refresh. */
export const searchProducts = (page: Page, text: string) => reloadingProducts(page, () => page.getByTestId('shop-search').fill(text));
/** Picks a category and waits for the list to refresh. */
export const filterCategory = (page: Page, category: ShopCategory) => reloadingProducts(page, () => page.getByTestId('shop-category').selectOption(category));
/** Picks a sort order and waits for the list to refresh. */
export const sortProducts = (page: Page, option: SortOption) => reloadingProducts(page, () => page.getByTestId('shop-sort').selectOption({ label: option }));
/** Clicks a pagination button and waits for the list to refresh. */
export const goToProductPage = (page: Page, n: number) => reloadingProducts(page, () => page.getByTestId(`shop-page-${n}`).click());

/** Names and prices (as numbers) of the products currently listed. */
export async function listedProducts(page: Page) {
  const names = await page.getByTestId('product-name').allInnerTexts();
  const prices = (await page.getByTestId('product-price').allInnerTexts()).map(parseMoney);
  return names.map((name, i) => ({ name, price: prices[i] }));
}

export const productCard = (page: Page, name: string) => page.getByTestId('product-card').filter({ hasText: name });
export const cartLine = (page: Page, name: string) => page.getByTestId('cart-line').filter({ hasText: name });

/** Adds a product from the current product page to the cart, then sets its quantity to `qty`. */
export async function addToCart(page: Page, name: string, qty = 1) {
  await productCard(page, name).getByRole('button', { name: 'Add to cart' }).click();
  await expect(cartLine(page, name)).toBeVisible();
  await setQuantity(page, name, qty);
}

/** Clicks the cart line's Increase / Decrease buttons until it shows `qty`. */
export async function setQuantity(page: Page, name: string, qty: number) {
  const line = cartLine(page, name);
  const current = Number(await line.getByTestId('qty').innerText());
  const button = line.getByRole('button', { name: qty > current ? 'Increase' : 'Decrease' });
  for (let i = 0; i < Math.abs(qty - current); i++) await button.click();
  await expect(line.getByTestId('qty')).toHaveText(String(qty));
}

export async function removeFromCart(page: Page, name: string) {
  await cartLine(page, name).getByRole('button', { name: 'Remove' }).click();
  await expect(cartLine(page, name)).toHaveCount(0);
}

/** Shipping the shop should charge for a subtotal. */
export const expectedShipping = (subtotal: number) => (subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE);

/** Asserts the cart summary shows `subtotal`, the matching shipping fee and their sum. */
export async function expectCartTotals(page: Page, subtotal: number) {
  const shipping = expectedShipping(subtotal);
  await expect(page.getByTestId('subtotal')).toHaveText(formatMoney(subtotal));
  await expect(page.getByTestId('shipping')).toHaveText(shipping === 0 ? 'FREE' : formatMoney(shipping));
  await expect(page.getByTestId('total')).toHaveText(formatMoney(subtotal + shipping));
}

/** Opens the checkout dialog and returns it. */
export async function openCheckout(page: Page) {
  await page.getByRole('button', { name: 'Checkout' }).click();
  const dialog = page.getByRole('dialog', { name: 'Checkout' });
  await expect(dialog).toBeVisible();
  return dialog;
}

/** Fills the given checkout fields and clicks "Place order". Does not assert the outcome. */
export async function submitCheckout(page: Page, customer: Partial<Customer> = DEFAULT_CUSTOMER) {
  const dialog = page.getByRole('dialog', { name: 'Checkout' });
  if (customer.name !== undefined) await dialog.getByLabel('Full name').fill(customer.name);
  if (customer.email !== undefined) await dialog.getByLabel('Email').fill(customer.email);
  if (customer.address !== undefined) await dialog.getByLabel('Address').fill(customer.address);
  await dialog.getByRole('button', { name: 'Place order' }).click();
  return dialog;
}

/** Checks out the current cart and returns the order id. Leaves the "Order confirmed" dialog open. */
export async function placeOrder(page: Page, customer: Customer = DEFAULT_CUSTOMER) {
  await openCheckout(page);
  await submitCheckout(page, customer);
  const confirmed = page.getByRole('dialog', { name: 'Order confirmed' });
  await expect(confirmed.getByTestId('order-id')).toHaveText(/^\d+$/);
  return { orderId: Number(await confirmed.getByTestId('order-id').innerText()), dialog: confirmed };
}
