import { expect, test } from '@playwright/test';

test('Rejects an incorrect password and still shows the login form after reload', async ({ page }) => {
    // prelude: begin (recorded; re-rendered on heal)
    await page.goto('');
    // prelude: end
  await page.getByRole('link', { name: 'Login, register & OTP', exact: true }).click();
  await expect(page.getByRole('textbox', { name: 'Email', exact: true })).toBeVisible();
  // step: 0
  // expected: step 0 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('textbox', { name: 'Email', exact: true })).toBeVisible();

  await page.getByRole('textbox', { name: 'Email', exact: true }).fill('practice@testyard.dev');
  // step: 1

  await page.getByRole('textbox', { name: 'Password', exact: true }).fill('WrongPass1!');
  await expect(page.getByRole('textbox', { name: 'Password', exact: true })).toHaveValue('WrongPass1!');
  // step: 2

  await page.getByRole('button', { name: 'Log in', exact: true }).click();
  // step: 3
  // expected: step 3 (code-rendered; re-rendered on heal)
  await expect(page.getByTestId('login-msg')).toContainText("Incorrect email address or password", { ignoreCase: true });

  await page.getByRole('link', { name: 'Login, register & OTP', exact: true }).press('Control+r');
  // step: 4
  // expected: step 4 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('button', { name: 'Log in', exact: true })).toBeVisible();
});
