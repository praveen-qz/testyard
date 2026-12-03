import { test, expect } from '@playwright/test';

test('opens the TestYard home page and navigates to Text inputs & forms', async ({ page }) => {
    // prelude: begin (recorded; re-rendered on heal)
    await page.goto('');
    // prelude: end
  await page.getByRole('link', { name: 'TestYard automation practice', exact: true }).click();
  // step: 0
  // expected: step 0 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('heading', { name: 'Free QA practice website for test automation', exact: true })).toContainText("Free QA practice website for test automation", { ignoreCase: true });
  await page.getByRole('link', { name: 'Text inputs & forms', exact: true }).click();
  // step: 1
  // expected: step 1 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/practice\/inputs(?:[/?#]|$)/);
  await expect(page.getByRole('link', { name: 'Text inputs & forms', exact: true })).toContainText("Text inputs & forms", { ignoreCase: true });
});
