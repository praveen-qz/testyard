import { test, expect } from '@playwright/test';

test('New user can register, is blocked from registering twice, and can log in', { tag: ['@regression', '@auth'] }, async ({ page }) => {
  const user = { name: 'Nora Novak', email: `nora.${Date.now()}@example.com`, password: 'Passw0rd!' };
  const form = page.getByTestId('register');
  const register = async (confirm: string) => {
    await form.getByLabel('Full name').fill(user.name);
    await form.getByLabel('Email').fill(user.email);
    await form.getByLabel('Password', { exact: true }).fill(user.password);
    await form.getByLabel('Confirm password').fill(confirm);
    await form.getByRole('button', { name: 'Create account' }).click();
  };

  await page.goto('/practice/auth');
  await page.getByRole('tab', { name: 'Register' }).click();

  await register('Different1!');
  await expect(form.getByTestId('msg-error')).toHaveText('Passwords do not match');

  await register(user.password);
  await expect(form.getByTestId('msg-success')).toHaveText('Account created — you can now log in.');

  await register(user.password);
  await expect(form.getByTestId('msg-error')).toHaveText('An account with this email already exists');

  await page.getByRole('tab', { name: 'Login' }).click();
  const login = page.getByTestId('login');
  await login.getByLabel('Email').fill(user.email);
  await login.getByLabel('Password').fill(user.password);
  await login.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByTestId('profile-name')).toHaveText(user.name);
  await expect(page.getByTestId('profile-email')).toHaveText(user.email);
});
