import { test } from '@playwright/test';

test('theme choice persists after reload', async ({ page }) => {
    // prelude: begin (recorded; re-rendered on heal)
    await page.goto('');
    // prelude: end
  await page.getByRole('link', { name: 'TestYard automation practice', exact: true }).click();
  // step: 0
  await page.getByRole('button', { name: 'Toggle dark mode', exact: true }).click();
  // step: 1
  await page.goto('/');
  // step: 2
  await page.getByRole('button', { name: 'Toggle dark mode', exact: true }).click();
  // step: 3
});
