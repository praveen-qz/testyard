import { expect, test } from '@playwright/test';

test('filters the data grid by department, sorts by score, and opens the last page', async ({ page }) => {
    // prelude: begin (recorded; re-rendered on heal)
    await page.goto('');
    // prelude: end
  await page.getByRole('link', { name: 'Data grid: sort, filter, paginate', exact: true }).click();
  // step: 0
  // expected: step 0 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/practice\/table\-grid(?:[/?#]|$)/);
  await expect(page.getByText('Showing 1–10 of 120 · 0 selected', { exact: true })).toContainText("Showing 1–10 of 120 · 0 selected", { ignoreCase: true });
  await page.getByRole('combobox', { name: 'Department', exact: true }).selectOption({ label: 'QA' });
  // step: 1
  // expected: step 1 (code-rendered; re-rendered on heal)
  await expect(page.getByText('Showing 1–10 of 25 · 0 selected', { exact: true })).toContainText("Showing 1–10 of 25 · 0 selected", { ignoreCase: true });
  await page.getByText('Score', { exact: true }).click();
  // expected: step 2 The score column is sorted in either direction.
  // step: 2
  await page.getByText('Score', { exact: true }).click();
  // expected: step 3 The score column is sorted in descending order.
  await expect(page.getByText('Score', { exact: true })).toHaveAttribute('aria-sort', 'descending');
  // step: 3
  await page.getByRole('combobox', { name: 'Department', exact: true }).selectOption({ label: 'All departments' });
  // expected: step 4 The first department option is selected.
  await expect(page.getByRole('combobox', { name: 'Department', exact: true })).toHaveJSProperty('selectedIndex', 0);
  // step: 4
  await page.getByRole('combobox', { name: 'Page size', exact: true }).selectOption({ label: '25 / page' });
  // expected: step 5 The second page-size option is selected.
  await expect(page.getByRole('combobox', { name: 'Page size', exact: true })).toHaveJSProperty('selectedIndex', 1);
  // step: 5
  await page.getByRole('button', { name: 'Last', exact: true }).click();
  // step: 6
  // expected: step 6 (code-rendered; re-rendered on heal)
  await expect(page.getByText('Showing 101–120 of 120 · 0 selected', { exact: true })).toContainText("Showing 101–120 of 120 · 0 selected", { ignoreCase: true });
});
