// Case: tests/cases/flight-booking-end-to-end.md
import { test, expect } from '@playwright/test';

test('Two passengers can be booked on a flight from search to confirmation', { tag: ['@smoke', '@flights'] }, async ({ page }) => {
  const currentStep = page.getByTestId('wizard-steps').locator('[aria-current="step"]');
  const departure = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

  await page.goto('/practice/flights');
  await expect(currentStep).toHaveText('1. Search');

  await page.getByTestId('from').selectOption('Delhi (DEL)');
  await page.getByTestId('to').selectOption('Delhi (DEL)');
  await page.getByRole('button', { name: 'Search flights' }).click();
  await expect(page.getByTestId('search-error')).toHaveText('Origin and destination must differ');

  await page.getByTestId('to').selectOption('London (LHR)');
  await page.getByLabel('Departure').fill(departure);
  await page.getByLabel('Passengers (1–4)').fill('2');
  await page.getByRole('button', { name: 'Search flights' }).click();
  await expect(currentStep).toHaveText('2. Choose flight');
  await expect(page.getByTestId('flight')).toHaveCount(5);
  await expect(page.getByTestId('flight-price')).toHaveText(Array(5).fill(/^\$\d+\.\d{2}$/));

  const firstFlight = page.getByTestId('flight').first();
  const price = Number((await firstFlight.getByTestId('flight-price').innerText()).replace('$', ''));
  await firstFlight.getByRole('button', { name: 'Select' }).click();
  await expect(currentStep).toHaveText('3. Passengers');
  await expect(page.getByLabel(/^Passenger \d name$/)).toHaveCount(2);

  await page.getByLabel('Passenger 1 name').fill('Asha Verma');
  await page.getByLabel('Passenger 1 email').fill('asha@example.com');
  await page.getByLabel('Passenger 2 name').fill('Liam Carter');
  await page.getByLabel('Passenger 2 email').fill('liam@example.com');
  await page.getByRole('button', { name: 'Continue to payment' }).click();
  await expect(currentStep).toHaveText('4. Payment');
  await expect(page.getByTestId('review-total')).toHaveText(`$${(price * 2).toFixed(2)}`);

  await page.getByLabel('Card number').fill('1234');
  await page.getByLabel('Expiry').fill('12/30');
  await page.getByLabel('CVC').fill('123');
  await page.getByTestId('pay').click();
  await expect(page.getByTestId('pay-error')).toHaveText('Card number must be 16 digits');

  await page.getByLabel('Card number').fill('4242 4242 4242 4242');
  await page.getByTestId('pay').click();
  await expect(page.getByTestId('booking-confirmed')).toContainText('Booking confirmed!');
  await expect(page.getByTestId('booking-ref')).toHaveText(/^TY-[A-Z0-9]+$/);
});
