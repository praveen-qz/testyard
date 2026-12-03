import { test, expect } from '@playwright/test';

test('Empty form submission shows validation errors', async ({ page }) => {
    // prelude: begin (recorded; re-rendered on heal)
    await page.goto('');
    // prelude: end
  await page.getByRole('link', { name: 'Text inputs & forms', exact: true }).click();
  // step: 0
  // expected: step 0 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/practice\/inputs(?:[/?#]|$)/);
  await expect(page.getByRole('link', { name: 'Text inputs & forms', exact: true })).toContainText("Text inputs & forms", { ignoreCase: true });
  await page.getByRole('button', { name: 'Submit', exact: true }).click();
  // step: 1
  // expected: step 1 (code-rendered; re-rendered on heal)
  await expect(page.getByText('First name must be at least 2 characters', { exact: true })).toContainText("First name must be at least 2 characters", { ignoreCase: true });
  await page.getByRole('button', { name: 'Reset', exact: true }).click();
  // step: 2
});
