// Case: tests/cases/renew/flights-declined-card.md
import { test, expect } from '@playwright/test';
import { currentStep, fillPassengers, pay, searchFlights, selectFlight, VALID_CARD } from '../../helpers/flights';

test('A card the issuer declines does not confirm the booking', { tag: ['@regression', '@flights', '@payment'] }, async ({ page }) => {
  await searchFlights(page, { from: 'Delhi (DEL)', to: 'London (LHR)' });
  await selectFlight(page, 0);
  await fillPassengers(page, [{ name: 'Asha Verma', email: 'asha@example.com' }]);
  await expect(currentStep(page)).toHaveText('4. Payment');

  await pay(page, { ...VALID_CARD, number: '4000 0000 0000 0002' });
  await expect(page.getByTestId('pay-error')).toHaveText('Card declined by issuer');
  await expect(page.getByTestId('booking-confirmed')).toHaveCount(0);
});
