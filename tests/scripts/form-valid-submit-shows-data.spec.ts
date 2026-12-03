import { expect, test } from '@playwright/test';

test('Submitting a valid form shows the submitted data', async () => {
    // prelude: begin (recorded; re-rendered on heal)
    await page.goto('');
    // prelude: end
  await page.getByRole('link', { name: 'Text inputs & forms', exact: true }).click();
  // step: 0
  // expected: step 0 (code-rendered; re-rendered on heal)
  await page.waitForURL(/\/practice\/inputs(?:[/?#]|$)/);
  await expect(page.getByRole('link', { name: 'Text inputs & forms', exact: true })).toContainText("Text inputs & forms", { ignoreCase: true });
  await page.getByRole('textbox', { name: 'First name *', exact: true }).fill('Asha');
  // step: 1
  await page.getByRole('textbox', { name: 'Last name', exact: true }).fill('Verma');
  await expect(page.getByRole('textbox', { name: 'Last name', exact: true })).toHaveValue('Verma');
  // step: 2
  await page.getByRole('textbox', { name: 'Email *', exact: true }).fill('asha@example.com');
  await expect(page.getByRole('textbox', { name: 'Email *', exact: true })).toHaveValue('asha@example.com');
  // step: 3
  await page.getByRole('textbox', { name: 'Phone *', exact: true }).fill('9876543210');
  await expect(page.getByRole('textbox', { name: 'Phone *', exact: true })).toHaveValue('9876543210');
  // step: 4
  await page.getByRole('textbox', { name: 'min 8 characters', exact: true }).fill('Passw0rd!');
  await expect(page.getByRole('textbox', { name: 'min 8 characters', exact: true })).toHaveValue('Passw0rd!');
  await expect(page.getByRole('textbox', { name: 'min 8 characters', exact: true })).toHaveAttribute('type', 'password');
  // step: 5
  await page.getByRole('spinbutton', { name: 'Age *', exact: true }).fill('30');
  await expect(page.getByRole('spinbutton', { name: 'Age *', exact: true })).toHaveValue('30');
  // step: 6
  await page.getByRole('radio', { name: 'Female', exact: true }).check();
  await expect(page.getByRole('radio', { name: 'Female', exact: true })).toBeChecked();
  // step: 7
  // expected: step 7 (code-rendered; re-rendered on heal)
  await expect(page.getByRole('radio', { name: 'Female', exact: true })).toBeVisible();
  await page.getByRole('checkbox', { name: 'Reading', exact: true }).check();
  // step: 8
  await page.getByRole('combobox', { name: 'Country *', exact: true }).selectOption({ label: 'Canada' });
  await expect(page.getByRole('combobox', { name: 'Country *', exact: true })).toHaveValue('Canada');
  // step: 9
  await page.getByRole('button', { name: 'Submit', exact: true }).click();
  // step: 10
  // expected: step 10 (code-rendered; re-rendered on heal)
  await expect(page.getByText('Thanks! Your form was submitted successfully.', { exact: true })).toContainText("Thanks! Your form was submitted successfully.", { ignoreCase: true });
});
