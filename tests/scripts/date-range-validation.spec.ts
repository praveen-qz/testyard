import { test, expect } from '@playwright/test';

test('Date range rejects an end date before the start date', { tag: ['@regression', '@datepickers'] }, async ({ page }) => {
  // Only one calendar is open at a time. Both dates stay in the month it opens on.
  const calendar = page.getByTestId('calendar').filter({ visible: true });
  const pickDay = async (field: string, day: string) => {
    await page.getByTestId(field).click();
    await calendar.getByRole('button', { name: day, exact: true }).click();
    await expect(calendar).toHaveCount(0);
    await expect(page.getByTestId(field)).toHaveValue(new RegExp(`^${day}/\\d{2}/\\d{4}$`));
  };
  const result = page.getByTestId('range-out');

  await page.goto('/practice/datepickers');
  await expect(result).toHaveText('Pick a start and end date');

  await pickDay('range-start', '15');
  await pickDay('range-end', '10');
  await expect(result).toHaveText('End date must be on or after the start date');

  await pickDay('range-end', '15');
  await expect(result).toHaveText(/^Range OK: (\d{4}-\d{2}-15) → \1$/);

  await pickDay('range-end', '20');
  await expect(result).toHaveText(/^Range OK: (\d{4}-\d{2})-15 → \1-20$/);
});
