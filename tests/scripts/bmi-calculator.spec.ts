import { test, expect } from '@playwright/test';

// At a height of 100 cm the BMI equals the weight, which makes the category limits easy to hit.
const categories = [
  { weight: '18.4', category: 'Underweight' },
  { weight: '18.5', category: 'Normal' },
  { weight: '24.9', category: 'Normal' },
  { weight: '25', category: 'Overweight' },
  { weight: '29.9', category: 'Overweight' },
  { weight: '30', category: 'Obese' },
];

const invalid = [
  { name: 'empty fields', height: '', weight: '' },
  { name: 'height too small', height: '50', weight: '70' },
  { name: 'height too large', height: '260', weight: '70' },
  { name: 'negative weight', height: '170', weight: '-70' },
];

test.describe('BMI calculator', { tag: ['@regression', '@miniapps', '@boundary'] }, () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/practice/miniapps');
  });

  for (const { weight, category } of categories) {
    test(`BMI ${weight} is ${category}`, async ({ page }) => {
      await page.getByLabel('Height (cm)').fill('100');
      await page.getByLabel('Weight (kg)').fill(weight);
      await page.getByRole('button', { name: 'Calculate' }).click();
      await expect(page.getByTestId('bmi-value')).toHaveText(Number(weight).toFixed(1));
      await expect(page.getByTestId('bmi-cat')).toHaveText(category);
    });
  }

  for (const { name, height, weight } of invalid) {
    test(`Rejects ${name}`, async ({ page }) => {
      await page.getByLabel('Height (cm)').fill(height);
      await page.getByLabel('Weight (kg)').fill(weight);
      await page.getByRole('button', { name: 'Calculate' }).click();
      await expect(page.getByTestId('bmi-out')).toHaveText('Enter height 50–260 cm and weight 10–400 kg');
      await expect(page.getByTestId('bmi-value')).toHaveCount(0);
    });
  }
});
