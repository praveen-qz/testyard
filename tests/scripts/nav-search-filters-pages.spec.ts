import { test, expect } from '@playwright/test';

test('Sidebar search filters practice pages and restores the list when cleared', async ({ page }) => {
    // prelude: begin (recorded; re-rendered on heal)
    await page.goto('');
    // prelude: end
  await page.getByRole('link', { name: 'TestYard automation practice', exact: true }).click();
  // step: 0
  // expected: step 0 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('link', { name: 'Shadow DOM', exact: true })).toContainText("Shadow DOM", { ignoreCase: true });
  await page.getByRole('searchbox', { name: 'Search pages', exact: true }).fill('shadow dom');
  // step: 1
  // expected: step 1 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('link', { name: 'Shadow DOM', exact: true })).toContainText("Shadow DOM", { ignoreCase: true });
  await page.getByRole('searchbox', { name: 'Search pages', exact: true }).fill('zzzz');
  // step: 2
  // expected: step 2 (code-rendered; re-rendered on heal)
  await expect(page.getByText('No pages match.', { exact: true })).toContainText("No pages match.", { ignoreCase: true });
  await page.getByRole('searchbox', { name: 'Search pages', exact: true }).fill('');
  // step: 3
  // expected: step 3 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('link', { name: 'Static table', exact: true })).toContainText("Static table", { ignoreCase: true });
});
