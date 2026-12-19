// Case: tests/cases/renew/flights-four-passengers-review-total.md
import { test, expect } from '@playwright/test';
import { currentStep, fillPassengers, searchFlights, selectFlight } from '../../helpers/flights';
import { formatMoney, parseMoney } from '../../helpers/money';

test('Booking the maximum of four passengers multiplies the fare by four', { tag: ['@regression', '@flights', '@booking'] }, async ({ page }) => {
  await searchFlights(page, { from: 'Singapore (SIN)', to: 'New York (JFK)', passengers: 4 });
  await expect(page.getByTestId('flight')).toHaveCount(5);

  const fare = parseMoney(await page.getByTestId('flight-price').first().innerText());
  await selectFlight(page, 0);
  await expect(page.getByLabel(/^Passenger \d name$/)).toHaveCount(4);

  await fillPassengers(page, [1, 2, 3, 4].map(n => ({ name: `Passenger ${n} Test`, email: `p${n}@example.com` })));
  await expect(currentStep(page)).toHaveText('4. Payment');
  const total = formatMoney(fare * 4);
  await expect(page.getByTestId('review')).toContainText(`4 × ${formatMoney(fare)} = ${total}`);
  await expect(page.getByTestId('pay')).toHaveText(`Pay ${total}`);
});
