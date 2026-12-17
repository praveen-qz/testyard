// Case: tests/cases/renew/notes-completed-state-persists-after-reload.md
import { test, expect } from '@playwright/test';
import { addNote, noteCard, openNotesSignedIn, setCompleted } from '../../helpers/notes';

test('A completed note stays completed after a reload', { tag: ['@regression', '@notes'] }, async ({ page }) => {
  const done = (title: string) => noteCard(page, title).getByRole('checkbox', { name: 'Completed' });

  await openNotesSignedIn(page);
  await addNote(page, { title: 'File taxes' });
  await addNote(page, { title: 'Book dentist' });
  await expect(done('File taxes')).not.toBeChecked();

  const saved = page.waitForResponse(r => r.url().includes('/api/notes/') && r.request().method() === 'PATCH' && r.ok());
  await setCompleted(page, 'File taxes');
  await saved;

  await page.reload();
  await expect(done('File taxes')).toBeChecked();
  await expect(done('Book dentist')).not.toBeChecked();
});
