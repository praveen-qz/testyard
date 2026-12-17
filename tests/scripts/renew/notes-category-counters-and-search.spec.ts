// Case: tests/cases/renew/notes-category-counters-and-search.md
import { test, expect } from '@playwright/test';
import { addNote, expectNoteCounts, openNotesSignedIn, searchNotes } from '../../helpers/notes';

test('Note counters per category update and search narrows the list', { tag: ['@regression', '@notes'] }, async ({ page }) => {
  await openNotesSignedIn(page);
  await expectNoteCounts(page, { All: 0 });

  await addNote(page, { title: 'Pay rent', category: 'Home' });
  await addNote(page, { title: 'Sprint review', category: 'Work' });
  await addNote(page, { title: 'Gym session', category: 'Personal' });
  await expectNoteCounts(page, { All: 3, Home: 1, Work: 1, Personal: 1 });

  await searchNotes(page, 'gym');
  await expect(page.getByTestId('note-title-text')).toHaveText(['Gym session']);

  await searchNotes(page, 'zzz');
  await expect(page.getByTestId('note-empty')).toHaveText('No notes to show.');
  await expectNoteCounts(page, { All: 3 });
});
