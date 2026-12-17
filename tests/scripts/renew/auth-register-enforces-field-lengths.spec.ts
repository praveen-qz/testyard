// Case: tests/cases/renew/auth-register-enforces-field-lengths.md
import { test, expect } from '@playwright/test';
import { openAuth, submitRegistration, uniqueUser } from '../../helpers/auth';

test('Registration rejects a too-short name and password with field-level errors', { tag: ['@regression', '@auth', '@validation'] }, async ({ page }) => {
  const user = uniqueUser('Al', 'abc');
  const form = page.getByTestId('register');
  await openAuth(page, 'Register');

  await submitRegistration(page, user);
  const error = form.getByTestId('msg-error');
  await expect(error).toContainText('Validation failed');
  await expect(error).toContainText('name: name must be 3-100 characters');
  await expect(error).toContainText('password: password must be 6-30 characters');

  await submitRegistration(page, { ...user, name: 'Ali Khan', password: 'Passw0rd!' });
  await expect(form.getByTestId('msg-success')).toHaveText('Account created — you can now log in.');
});
