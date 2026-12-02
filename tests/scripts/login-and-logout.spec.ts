// Case: tests/cases/login-and-logout.md
import { test, expect } from '@playwright/test';

test('Demo user can log in, stay signed in after reload and log out', { tag: ['@smoke', '@auth'] }, async ({ page }) => {
  await page.goto('/practice/auth');
  await expect(page.getByRole('tab', { name: 'Login' })).toHaveAttribute('aria-selected', 'true');

  const login = page.getByTestId('login');
  await login.getByLabel('Email').fill('practice@testyard.dev');
  await login.getByLabel('Password').fill('SecretPass1!');
  await login.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByTestId('profile-email')).toHaveText('practice@testyard.dev');

  await page.reload();
  await expect(page.getByTestId('profile-card')).toBeVisible();

  await page.getByRole('button', { name: 'Log out' }).click();
  await expect(login).toBeVisible();
  await expect(page.getByTestId('profile-card')).toHaveCount(0);
});
