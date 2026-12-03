import { expect, test } from '@playwright/test';

test('Log in, stay signed in after F5, and log out', async ({ page }) => {
    // prelude: begin (recorded; re-rendered on heal)
    await page.goto('');
    // prelude: end
  const password = process.env.TESTYARD_PASSWORD;
  if (!password) {
    throw new Error('TESTYARD_PASSWORD must be set');
  }

  await page.getByRole('link', { name: 'Login, register & OTP', exact: true }).click();
  // step: 0
  // expected: step 0 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/practice\/auth(?:[/?#]|$)/);
  await expect(page.getByRole('tab', { name: 'Login', exact: true })).toContainText("Login", { ignoreCase: true });
  await page.getByRole('textbox', { name: 'Email', exact: true }).fill('practice@testyard.dev');
  // step: 1
  await page.getByRole('textbox', { name: 'Password', exact: true }).fill(password);
  await expect(page.getByRole('textbox', { name: 'Password', exact: true })).toHaveValue(password);
  // step: 2
  await page.getByRole('button', { name: 'Log in', exact: true }).click();
  // step: 3
  // expected: step 3 (code-rendered; re-rendered on heal)
  await expect(page.getByText('practice@testyard.dev', { exact: true })).toContainText("practice@testyard.dev", { ignoreCase: true });
  await page.getByRole('textbox', { name: 'Display name', exact: true }).press('F5');
  // step: 4
  await page.getByRole('button', { name: 'Log out', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Log out', exact: true })).toBeHidden();
  await expect(page.getByRole('button', { name: 'Log in', exact: true })).toBeVisible();
  // step: 5
  // expected: step 5 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('textbox', { name: 'Email', exact: true })).toBeVisible();
});
