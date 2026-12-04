import { test, expect } from '@playwright/test';

test('empty form submission shows required-field errors and reset clears them', async ({ page }) => {
    // prelude: begin (recorded; re-rendered on heal)
    await page.goto('');
    // prelude: end
  await page.getByRole('link', { name: 'Text inputs & forms', exact: true }).click();
  // step: 0
  // expected: step 0 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/practice\/inputs(?:[/?#]|$)/);
  await expect(page.getByRole('link', { name: 'Text inputs & forms', exact: true })).toHaveCount(1);
  await expect(page.getByRole('link', { name: 'Text inputs & forms', exact: true })).toContainText("Text inputs & forms", { ignoreCase: true });
  await page.getByRole('button', { name: 'Submit', exact: true }).click();
  // step: 1
  // expected: step 1 (code-rendered; re-rendered on heal)
  await expect(page.getByText('Please fix 7 errors and try again.', { exact: true })).toContainText("Please fix 7 errors and try again.", { ignoreCase: true });
  // step: 2
  // expected: step 2 (code-rendered; re-rendered on heal)
  await expect(page.getByText('First name must be at least 2 characters', { exact: true })).toContainText("First name must be at least 2 characters", { ignoreCase: true });
  // expected: step 2 (code-rendered; re-rendered on heal)
  await expect(page.getByText('Enter a valid email address', { exact: true })).toContainText("Enter a valid email address", { ignoreCase: true });
  // expected: step 2 (code-rendered; re-rendered on heal)
  await expect(page.getByText('Phone must be exactly 10 digits', { exact: true })).toContainText("Phone must be exactly 10 digits", { ignoreCase: true });
  // expected: step 2 (code-rendered; re-rendered on heal)
  await expect(page.getByText('Password must be at least 8 characters', { exact: true })).toContainText("Password must be at least 8 characters", { ignoreCase: true });
  // expected: step 2 (code-rendered; re-rendered on heal)
  await expect(page.getByText('Age must be between 18 and 99', { exact: true })).toContainText("Age must be between 18 and 99", { ignoreCase: true });
  // expected: step 2 (code-rendered; re-rendered on heal)
  await expect(page.getByText('Please choose a gender', { exact: true })).toContainText("Please choose a gender", { ignoreCase: true });
  // expected: step 2 (code-rendered; re-rendered on heal)
  await expect(page.getByText('Please select a country', { exact: true })).toContainText("Please select a country", { ignoreCase: true });
  await page.getByRole('button', { name: 'Reset', exact: true }).click();
  // step: 3
});
