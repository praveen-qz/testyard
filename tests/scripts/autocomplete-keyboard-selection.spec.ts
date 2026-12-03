import { expect, test } from '@playwright/test';

test('Select United States from the Country autocomplete with the keyboard', async ({ page }) => {
    // prelude: begin (recorded; re-rendered on heal)
    await page.goto('');
    // prelude: end
  await page.getByRole('link', { name: 'Dropdowns & autocomplete', exact: true }).click();
  // step: 0
  // expected: step 0 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/practice\/dropdowns(?:[/?#]|$)/);
  await expect(page.getByText('Chosen: none', { exact: true })).toContainText("Chosen: none", { ignoreCase: true });
  await page.getByRole('combobox', { name: 'Country', exact: true }).fill('uni');
  // step: 1
  // expected: step 1 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('option', { name: 'United Kingdom', exact: true })).toContainText("United Kingdom", { ignoreCase: true });
  await page.getByRole('combobox', { name: 'Country', exact: true }).press('ArrowDown');
  // expected: step 2 The Country input has a nonempty aria-activedescendant attribute.
  // step: 2
  // expected: step 2 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('option', { name: 'United Kingdom', exact: true })).toBeVisible();
  await page.getByRole('combobox', { name: 'Country', exact: true }).press('ArrowDown');
  // step: 3
  // expected: step 3 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('option', { name: 'United States', exact: true })).toContainText("United States", { ignoreCase: true });
  await page.getByRole('combobox', { name: 'Country', exact: true }).press('Enter');
  // step: 4
  // expected: step 4 (code-rendered; re-rendered on heal)
  await expect(page.getByText('Chosen: United States', { exact: true })).toContainText("Chosen: United States", { ignoreCase: true });
});
