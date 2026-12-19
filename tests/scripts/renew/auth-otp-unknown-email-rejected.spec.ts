// Case: tests/cases/renew/auth-otp-unknown-email-rejected.md
import { test, expect } from '@playwright/test';
import { openAuth, submitOtpRequest, uniqueUser } from '../../helpers/auth';

test('A one-time code cannot be requested for an unregistered email', { tag: ['@regression', '@auth', '@security'] }, async ({ page }) => {
  await openAuth(page, 'One-time password');
  await submitOtpRequest(page, uniqueUser().email);
  await expect(page.getByTestId('otp-request-msg')).toHaveText('No account with this email');
  await expect(page.getByTestId('otp-info')).not.toContainText('your code is');
});
