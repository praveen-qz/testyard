import { expect, type Page } from '@playwright/test';
import { parseMoney } from './money';

export type Airport = 'Delhi (DEL)' | 'Mumbai (BOM)' | 'London (LHR)' | 'New York (JFK)' | 'Singapore (SIN)' | 'Dubai (DXB)';
export type FlightSearch = { from: Airport; to: Airport; daysAhead?: number; passengers?: number };
export type Passenger = { name: string; email: string };

/** ISO date (YYYY-MM-DD) `days` from today. */
export const isoDateFromToday = (days: number) => new Date(Date.now() + days * 86_400_000).toISOString().slice(0, 10);

/** The wizard step marked as current, e.g. "2. Choose flight". */
export const currentStep = (page: Page) => page.getByTestId('wizard-steps').locator('[aria-current="step"]');

/** Opens /practice/flights. */
export async function openFlights(page: Page) {
  await page.goto('/practice/flights');
  await expect(currentStep(page)).toHaveText('1. Search');
}

/** Fills step 1 and clicks "Search flights". Does not assert the outcome. */
export async function submitFlightSearch(page: Page, search: FlightSearch) {
  await page.getByTestId('from').selectOption(search.from);
  await page.getByTestId('to').selectOption(search.to);
  await page.getByLabel('Departure').fill(isoDateFromToday(search.daysAhead ?? 30));
  await page.getByLabel('Passengers (1–4)').fill(String(search.passengers ?? 1));
  await page.getByRole('button', { name: 'Search flights' }).click();
}

/** Opens the wizard, searches and waits for the result list. */
export async function searchFlights(page: Page, search: FlightSearch) {
  await openFlights(page);
  await submitFlightSearch(page, search);
  await expect(currentStep(page)).toHaveText('2. Choose flight');
  await expect(page.getByTestId('flight').first()).toBeVisible();
}

/** Returns the index and price of the cheapest result. */
export async function cheapestFlight(page: Page) {
  const prices = (await page.getByTestId('flight-price').allInnerTexts()).map(parseMoney);
  const index = prices.indexOf(Math.min(...prices));
  return { index, price: prices[index] };
}

/** Clicks "Select" on the n-th flight and waits for the passengers step. */
export async function selectFlight(page: Page, index: number) {
  await page.getByTestId('flight').nth(index).getByRole('button', { name: 'Select' }).click();
  await expect(currentStep(page)).toHaveText('3. Passengers');
}

/** Fills one name/email pair per passenger and clicks "Continue to payment". Does not assert the outcome. */
export async function fillPassengers(page: Page, passengers: Passenger[]) {
  for (const [i, p] of passengers.entries()) {
    await page.getByLabel(`Passenger ${i + 1} name`).fill(p.name);
    await page.getByLabel(`Passenger ${i + 1} email`).fill(p.email);
  }
  await page.getByRole('button', { name: 'Continue to payment' }).click();
}

export const VALID_CARD = { number: '4242 4242 4242 4242', expiry: '12/30', cvc: '123' };

/** Fills the payment form and clicks the pay button. Does not assert the outcome. */
export async function pay(page: Page, card = VALID_CARD) {
  await page.getByLabel('Card number').fill(card.number);
  await page.getByLabel('Expiry').fill(card.expiry);
  await page.getByLabel('CVC').fill(card.cvc);
  await page.getByTestId('pay').click();
}
