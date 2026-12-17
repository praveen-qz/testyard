// Case: tests/cases/renew/auth-otp-lockout-then-fresh-code.md
import { test, expect } from '@playwright/test';
import { DEMO_USER, openAuth, requestOtp, submitOtp } from '../../helpers/auth';

test('Third wrong one-time code locks the code and a fresh code signs the user in', { tag: ['@regression', '@auth', '@security'] }, async ({ page }) => {
  await openAuth(page, 'One-time password');
  const code = await requestOtp(page, DEMO_USER.email);
  const msg = page.getByTestId('otp-verify-msg');

  for (const left of [2, 1, 0]) {
    await submitOtp(page, '000000');
    await expect(msg).toHaveText(`Wrong OTP (${left} attempt(s) left)`);
  }

  await submitOtp(page, code);
  await expect(msg).toHaveText('Too many attempts. Request a new OTP');
  await expect(page.getByTestId('profile-card')).toHaveCount(0);

  const freshCode = await requestOtp(page, DEMO_USER.email);
  await submitOtp(page, freshCode);
  await expect(page.getByTestId('profile-email')).toHaveText(DEMO_USER.email);
});
