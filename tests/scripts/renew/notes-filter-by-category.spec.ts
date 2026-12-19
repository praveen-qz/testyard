// Case: tests/cases/renew/notes-filter-by-category.md
import { test, expect } from '@playwright/test';
import { addNote, expectNoteCounts, filterNotes, openNotesSignedIn } from '../../helpers/notes';

test('Category filter shows only the notes in that category', { tag: ['@regression', '@notes'] }, async ({ page }) => {
  await openNotesSignedIn(page);
  await addNote(page, { title: 'Pay rent', category: 'Home' });
  await addNote(page, { title: 'Sprint review', category: 'Work' });
  await addNote(page, { title: 'Team lunch', category: 'Work' });
  await expectNoteCounts(page, { All: 3, Home: 1, Work: 2 });

  const titles = page.getByTestId('note-title-text');
  await filterNotes(page, 'Work');
  await expect(titles).toHaveText(['Sprint review', 'Team lunch']);

  await filterNotes(page, 'All');
  await expect(titles).toHaveCount(3);
});
