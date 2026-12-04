import { test, expect } from '@playwright/test';

test('create, edit, and delete a note', async ({ page }) => {
    // prelude: begin (recorded; re-rendered on heal)
    await page.goto('');
    // prelude: end
  await page.getByRole('link', { name: 'Notes app', exact: true }).click();
  // step: 0
  // expected: step 0 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/practice\/notes(?:[/?#]|$)/);
  await expect(page.getByText('You need to be logged in to use the notes app.', { exact: true })).toHaveCount(1);
  await expect(page.getByText('You need to be logged in to use the notes app.', { exact: true })).toContainText("You need to be logged in to use the notes app.", { ignoreCase: true });
  await page.getByRole('button', { name: 'Quick login (demo account)', exact: true }).click();
  // step: 1
  // expected: step 1 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('heading', { name: 'New note', exact: true })).toContainText("New note", { ignoreCase: true });
  // expected: step 1 (code-rendered; re-rendered on heal)
  await expect(page.getByText('No notes to show.', { exact: true })).toContainText("No notes to show.", { ignoreCase: true });
  await page.getByRole('textbox', { name: 'Title', exact: true }).fill('Buy milk');
  // step: 2
  await page.getByRole('combobox', { name: 'Category', exact: true }).selectOption('Home');
  await expect(page.getByRole('combobox', { name: 'Category', exact: true })).toHaveValue('Home');
  // step: 3
  await page.getByRole('textbox', { name: 'Description', exact: true }).fill('Two litres');
  await expect(page.getByRole('textbox', { name: 'Description', exact: true })).toHaveValue('Two litres');
  // step: 4
  await page.getByRole('button', { name: 'Add note', exact: true }).click();
  // step: 5
  // expected: step 5 (code-rendered; re-rendered on heal)
  await expect(page.locator('label.check')).toContainText("Buy milk", { ignoreCase: true });
  // expected: step 5 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('button', { name: 'All (1)', exact: true })).toContainText("All (1)", { ignoreCase: true });
  // expected: step 5 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('button', { name: 'Home (1)', exact: true })).toContainText("Home (1)", { ignoreCase: true });
  await page.getByRole('button', { name: 'Edit', exact: true }).click();
  // step: 6
  // expected: step 6 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('dialog', { name: 'Edit note', exact: true })).toBeVisible();
  await page.getByTestId('edit-title').fill('Buy oat milk');
  // step: 7
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  // step: 8
  // expected: step 8 (code-rendered; re-rendered on heal)
  await expect(page.locator('label.check')).toContainText("Buy oat milk", { ignoreCase: true });
  await page.getByRole('button', { name: 'Delete', exact: true }).click();
  // step: 9
  // expected: step 9 (code-rendered; re-rendered on heal)
  await expect(page.getByText('No notes to show.', { exact: true })).toContainText("No notes to show.", { ignoreCase: true });
  // expected: step 9 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('button', { name: 'All (0)', exact: true })).toContainText("All (0)", { ignoreCase: true });
});
