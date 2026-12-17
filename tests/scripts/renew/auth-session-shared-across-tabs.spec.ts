// Case: tests/cases/renew/auth-session-shared-across-tabs.md
import { test, expect } from '@playwright/test';
import { login } from '../../helpers/auth';

test('Signing in once keeps the user signed in on another tab of the same browser', { tag: ['@regression', '@auth', '@session'] }, async ({ page, context }) => {
  await login(page);

  const secondTab = await context.newPage();
  await secondTab.goto('/practice/notes');
  await expect(secondTab.getByRole('heading', { name: 'New note' })).toBeVisible();
  await expect(secondTab.getByTestId('notes-gate')).toHaveCount(0);
});
