import { expect, type Page } from '@playwright/test';

export type NoteCategory = 'Home' | 'Work' | 'Personal';
export type NoteInput = { title: string; category?: NoteCategory; description?: string };

/** Opens /practice/notes and signs in with "Quick login (demo account)". */
export async function openNotesSignedIn(page: Page) {
  await page.goto('/practice/notes');
  await page.getByRole('button', { name: 'Quick login (demo account)' }).click();
  await expect(page.getByRole('heading', { name: 'New note' })).toBeVisible();
}

/** Fills the "New note" form and clicks "Add note". Does not assert the outcome. */
export async function submitNote(page: Page, note: NoteInput) {
  const form = page.getByTestId('note-form');
  await form.getByLabel('Title').fill(note.title);
  if (note.category) await form.getByLabel('Category').selectOption(note.category);
  if (note.description !== undefined) await form.getByLabel('Description').fill(note.description);
  await form.getByRole('button', { name: 'Add note' }).click();
}

export const noteCard = (page: Page, title: string) =>
  page.getByTestId('note-card').filter({ has: page.getByTestId('note-title-text').getByText(title, { exact: true }) });

/** Adds a note through the UI and waits for its card. */
export async function addNote(page: Page, note: NoteInput) {
  await submitNote(page, note);
  await expect(noteCard(page, note.title)).toBeVisible();
}

/** Ticks or clears the "Completed" checkbox on a note. */
export async function setCompleted(page: Page, title: string, completed = true) {
  await noteCard(page, title).getByRole('checkbox', { name: 'Completed' }).setChecked(completed);
}

/** Asserts the filter counters, e.g. `{ All: 3, Home: 1 }`. */
export async function expectNoteCounts(page: Page, counts: Partial<Record<'All' | NoteCategory, number>>) {
  for (const [label, n] of Object.entries(counts)) {
    await expect(page.getByTestId(`filter-${label.toLowerCase()}`)).toHaveText(`${label} (${n})`);
  }
}

/** Clicks a category filter button ("All", "Home", "Work" or "Personal"). */
export async function filterNotes(page: Page, label: 'All' | NoteCategory) {
  await page.getByTestId(`filter-${label.toLowerCase()}`).click();
}

/** Deletes a note and waits for its card to disappear. */
export async function deleteNote(page: Page, title: string) {
  await noteCard(page, title).getByRole('button', { name: 'Delete' }).click();
  await expect(noteCard(page, title)).toHaveCount(0);
}

/** Types into the notes search box. */
export async function searchNotes(page: Page, text: string) {
  await page.getByTestId('note-search').fill(text);
}
