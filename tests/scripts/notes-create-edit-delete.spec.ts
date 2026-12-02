// Case: tests/cases/notes-create-edit-delete.md
import { test, expect } from '@playwright/test';

test('Signed-in user can create, edit and delete a note', { tag: ['@regression', '@notes'] }, async ({ page }) => {
  await page.goto('/practice/notes');
  await expect(page.getByTestId('notes-gate')).toHaveText('You need to be logged in to use the notes app.');

  await page.getByRole('button', { name: 'Quick login (demo account)' }).click();
  await expect(page.getByRole('heading', { name: 'New note' })).toBeVisible();
  await expect(page.getByTestId('note-empty')).toHaveText('No notes to show.');

  const form = page.getByTestId('note-form');
  await form.getByLabel('Title').fill('Buy milk');
  await form.getByLabel('Category').selectOption('Home');
  await form.getByLabel('Description').fill('Two litres');
  await form.getByRole('button', { name: 'Add note' }).click();

  const note = page.getByTestId('note-card');
  await expect(note).toHaveCount(1);
  await expect(note.getByTestId('note-title-text')).toHaveText('Buy milk');
  await expect(page.getByTestId('filter-all')).toHaveText('All (1)');
  await expect(page.getByTestId('filter-home')).toHaveText('Home (1)');

  await note.getByRole('button', { name: 'Edit' }).click();
  const dialog = page.getByRole('dialog', { name: 'Edit note' });
  await dialog.getByLabel('Title').fill('Buy oat milk');
  await dialog.getByRole('button', { name: 'Save' }).click();
  await expect(dialog).toBeHidden();
  await expect(note.getByTestId('note-title-text')).toHaveText('Buy oat milk');

  await note.getByRole('button', { name: 'Delete' }).click();
  await expect(note).toHaveCount(0);
  await expect(page.getByTestId('note-empty')).toHaveText('No notes to show.');
  await expect(page.getByTestId('filter-all')).toHaveText('All (0)');
});
