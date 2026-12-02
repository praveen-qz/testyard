// Case: tests/cases/form-valid-submit-shows-data.md
import { test, expect } from '@playwright/test';

test('Submitting valid form data shows a success banner and the submitted data', { tag: ['@smoke', '@forms'] }, async ({ page }) => {
  await page.goto('/practice/inputs');
  await expect(page.getByTestId('page-title')).toHaveText('Text inputs & forms');

  const form = page.getByTestId('entry-form');
  await form.getByLabel('First name *').fill('Asha');
  await form.getByLabel('Last name').fill('Verma');
  await form.getByLabel('Email *').fill('asha@example.com');
  await form.getByLabel('Phone *').fill('9876543210');
  await form.locator('#password').fill('Passw0rd!');
  await form.getByLabel('Age *').fill('30');
  await expect(form.locator('#password')).toHaveAttribute('type', 'password');

  await form.getByLabel('Female').check();
  await form.getByLabel('Reading').check();
  await form.getByLabel('Country *').selectOption('Canada');

  await form.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByTestId('form-success')).toHaveText('Thanks! Your form was submitted successfully.');

  const submitted = JSON.parse(await page.getByTestId('result').innerText());
  expect(submitted).toMatchObject({
    firstName: 'Asha',
    lastName: 'Verma',
    email: 'asha@example.com',
    phone: '9876543210',
    password: '•'.repeat(9),
    age: '30',
    gender: 'female',
    country: 'Canada',
    hobbies: ['reading'],
  });
});
