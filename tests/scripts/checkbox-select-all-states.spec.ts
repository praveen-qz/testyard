import { test, expect } from '@playwright/test';

test('Select all updates the checkbox selection count as items are toggled', async ({ page }) => {
    // prelude: begin (recorded; re-rendered on heal)
    await page.goto('');
    // prelude: end
  await page.getByRole('link', { name: 'Radios, checkboxes & switches', exact: true }).click();
  // step: 0
  // expected: step 0 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/practice\/choices(?:[/?#]|$)/);
  await expect(page.getByText('0 of 4 selected', { exact: true })).toContainText("0 of 4 selected", { ignoreCase: true });
  await page.getByRole('checkbox', { name: 'Select all', exact: true }).check();
  // step: 1
  // expected: step 1 (code-rendered; re-rendered on heal)
  await expect(page.getByText('4 of 4 selected', { exact: true })).toContainText("4 of 4 selected", { ignoreCase: true });
  await page.getByRole('checkbox', { name: 'Pasta', exact: true }).uncheck();
  // step: 2
  // expected: step 2 (code-rendered; re-rendered on heal)
  await expect(page.getByText('3 of 4 selected', { exact: true })).toContainText("3 of 4 selected", { ignoreCase: true });
  await page.getByRole('checkbox', { name: 'Pasta', exact: true }).check();
  // step: 3
  // expected: step 3 (code-rendered; re-rendered on heal)
  await expect(page.getByText('4 of 4 selected', { exact: true })).toContainText("4 of 4 selected", { ignoreCase: true });
  await page.getByRole('checkbox', { name: 'Select all', exact: true }).uncheck();
  // step: 4
  // expected: step 4 (code-rendered; re-rendered on heal)
  await expect(page.getByText('0 of 4 selected', { exact: true })).toContainText("0 of 4 selected", { ignoreCase: true });
});
