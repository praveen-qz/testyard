import { test, expect } from '@playwright/test';

// Playwright locators pierce open shadow roots, so both cards are used the same way.
const cards = [
  { name: 'open', host: 'shadow-host', title: 'Open shadow card' },
  { name: 'nested', host: 'shadow-outer', title: 'Nested shadow card' },
];

test.describe('Shadow DOM', { tag: ['@regression', '@shadow'] }, () => {
  for (const { name, host, title } of cards) {
    test(`Input inside the ${name} shadow root is echoed`, async ({ page }) => {
      await page.goto('/practice/shadow');
      const card = page.getByTestId(host);
      await expect(card.getByRole('heading', { name: title })).toBeVisible();

      await card.getByPlaceholder('inside shadow root').fill(`hello ${name}`);
      await card.getByRole('button', { name: 'Go' }).click();
      await expect(card.locator('#shadow-out')).toHaveText(`Result: hello ${name}`);
    });
  }

  test('Closed shadow root is not reachable', async ({ page }) => {
    await page.goto('/practice/shadow');
    const host = page.getByTestId('shadow-closed');
    await expect(host).toBeVisible();
    expect(await host.evaluate((el) => el.shadowRoot)).toBeNull();
    await expect(page.locator('#closed-btn')).toHaveCount(0);
  });
});
