// Case: tests/cases/renew/auth-password-reset-does-not-reveal-accounts.md
import { test, expect } from '@playwright/test';
import { DEMO_USER, openAuth, requestPasswordReset, uniqueUser } from '../../helpers/auth';

test('Password reset answers the same way for registered and unknown emails', { tag: ['@regression', '@auth', '@security'] }, async ({ page }) => {
  const generic = 'If that email exists, a reset link has been sent';
  await openAuth(page, 'Forgot password');

  expect(await requestPasswordReset(page, DEMO_USER.email)).toBe(generic);

  await page.getByTestId('forgot-msg').evaluate(el => (el.textContent = ''));
  expect(await requestPasswordReset(page, uniqueUser().email)).toBe(generic);
});
