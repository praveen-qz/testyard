import { expect, type Page } from '@playwright/test';

export type Credentials = { email: string; password: string };
export type NewUser = Credentials & { name: string };

/** Demo account published on the TestYard login page. */
export const DEMO_USER: NewUser = { name: 'Practice User', email: 'practice@testyard.dev', password: 'SecretPass1!' };

/** A user with a unique email, safe to register in parallel runs. */
export function uniqueUser(name = 'Nora Novak', password = 'Passw0rd!'): NewUser {
  return { name, email: `user.${Date.now()}${Math.floor(Math.random() * 1000)}@example.com`, password };
}

export type AuthTab = 'Login' | 'Register' | 'Forgot password' | 'One-time password';

/** Opens /practice/auth on the given tab. */
export async function openAuth(page: Page, tab: AuthTab = 'Login') {
  await page.goto('/practice/auth');
  if (tab !== 'Login') await page.getByRole('tab', { name: tab }).click();
  await expect(page.getByRole('tab', { name: tab })).toHaveAttribute('aria-selected', 'true');
}

/** Fills and submits the login form. Does not assert the outcome. */
export async function submitLogin(page: Page, creds: Credentials) {
  const form = page.getByTestId('login');
  await form.getByLabel('Email').fill(creds.email);
  await form.getByLabel('Password').fill(creds.password);
  await form.getByRole('button', { name: 'Log in' }).click();
}

/** Logs in through the UI (demo account by default) and waits for the profile card. */
export async function login(page: Page, creds: Credentials = DEMO_USER) {
  await openAuth(page, 'Login');
  await submitLogin(page, creds);
  await expect(page.getByTestId('profile-email')).toHaveText(creds.email);
}

/** Fills and submits the register form; `confirm` defaults to the password. Does not assert the outcome. */
export async function submitRegistration(page: Page, user: NewUser, confirm = user.password) {
  const form = page.getByTestId('register');
  await form.getByLabel('Full name').fill(user.name);
  await form.getByLabel('Email').fill(user.email);
  await form.getByLabel('Password', { exact: true }).fill(user.password);
  await form.getByLabel('Confirm password').fill(confirm);
  await form.getByRole('button', { name: 'Create account' }).click();
}

/** Clicks "Log out" and waits for the login form to come back. */
export async function logout(page: Page) {
  await page.getByRole('button', { name: 'Log out' }).click();
  await expect(page.getByTestId('login')).toBeVisible();
  await expect(page.getByTestId('profile-card')).toHaveCount(0);
}

/** "Forgot password" tab: submits an email and returns the message shown. */
export async function requestPasswordReset(page: Page, email: string) {
  await page.getByTestId('forgot-email').fill(email);
  await page.getByTestId('forgot-submit').click();
  const msg = page.getByTestId('forgot-msg');
  await expect(msg).not.toBeEmpty();
  return msg.innerText();
}

/** "One-time password" tab: submits the request form. Does not assert the outcome. */
export async function submitOtpRequest(page: Page, email: string) {
  await page.getByTestId('otp-request-email').fill(email);
  await page.getByTestId('otp-request-submit').click();
}

/** "One-time password" tab: requests a code and returns the 6-digit code shown in practice mode. */
export async function requestOtp(page: Page, email = DEMO_USER.email) {
  await page.getByTestId('otp-request-email').fill(email);
  const issued = page.waitForResponse(r => r.url().includes('/api/auth/otp/request') && r.ok());
  await page.getByTestId('otp-request-submit').click();
  const { data } = await (await issued).json();
  const info = page.getByTestId('otp-info');
  await expect(info).toContainText(data.otp);
  return data.otp as string;
}

/** "One-time password" tab: submits a code. Does not assert the outcome. */
export async function submitOtp(page: Page, code: string) {
  await page.getByTestId('otp-verify-otp').fill(code);
  await page.getByTestId('otp-verify-submit').click();
}
