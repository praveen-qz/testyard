// Case: tests/cases/renew/notes-delete-updates-counters.md
import { test, expect } from '@playwright/test';
import { addNote, deleteNote, expectNoteCounts, openNotesSignedIn } from '../../helpers/notes';

test('Deleting a note removes it and updates the counts', { tag: ['@regression', '@notes'] }, async ({ page }) => {
  await openNotesSignedIn(page);
  await addNote(page, { title: 'Pay rent', category: 'Home' });
  await addNote(page, { title: 'Water plants', category: 'Home' });
  await expectNoteCounts(page, { All: 2, Home: 2 });

  await deleteNote(page, 'Pay rent');
  await expect(page.getByTestId('note-title-text')).toHaveText(['Water plants']);
  await expectNoteCounts(page, { All: 1, Home: 1 });
});
