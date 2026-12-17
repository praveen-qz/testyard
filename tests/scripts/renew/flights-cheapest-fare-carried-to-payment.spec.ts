// Case: tests/cases/renew/flights-cheapest-fare-carried-to-payment.md
import { test, expect } from '@playwright/test';
import { cheapestFlight, currentStep, fillPassengers, pay, searchFlights, selectFlight } from '../../helpers/flights';
import { formatMoney } from '../../helpers/money';

test('The cheapest fare is carried through to the payment total for two passengers', { tag: ['@smoke', '@flights', '@booking'] }, async ({ page }) => {
  await searchFlights(page, { from: 'Mumbai (BOM)', to: 'Dubai (DXB)', passengers: 2 });

  const { index, price } = await cheapestFlight(page);
  await selectFlight(page, index);
  await expect(page.getByLabel(/^Passenger \d name$/)).toHaveCount(2);

  await fillPassengers(page, [
    { name: 'Asha Verma', email: 'asha@example.com' },
    { name: 'Liam Carter', email: 'liam@example.com' },
  ]);
  await expect(currentStep(page)).toHaveText('4. Payment');
  await expect(page.getByTestId('review-total')).toHaveText(formatMoney(price * 2));

  await pay(page);
  await expect(page.getByTestId('booking-confirmed')).toContainText('Booking confirmed!');
  await expect(page.getByTestId('booking-ref')).toHaveText(/^TY-[A-Z0-9]{6}$/);
});
