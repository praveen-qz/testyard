import { test, expect } from '@playwright/test';

test.describe('Tabs and accordion', { tag: ['@regression', '@tabs'] }, () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/practice/tabs');
  });

  test('Tabs switch by click and by arrow keys, wrapping at the ends', async ({ page }) => {
    const tab = (name: string) => page.getByRole('tab', { name });
    const expectActive = async (name: string) => {
      await expect(tab(name)).toHaveAttribute('aria-selected', 'true');
      await expect(page.getByRole('tab', { selected: true })).toHaveCount(1);
      // Hidden panels are not exposed by role, so exactly one panel must match.
      await expect(page.getByRole('tabpanel')).toHaveCount(1);
      await expect(page.getByRole('tabpanel')).toContainText(`${name} content`);
    };
    await expectActive('Overview');

    await tab('Specs').click();
    await expectActive('Specs');

    await tab('Specs').press('ArrowRight');
    await expect(tab('Reviews')).toBeFocused();
    await expectActive('Reviews');

    await tab('Reviews').press('ArrowRight');
    await expectActive('Overview');

    await tab('Overview').press('ArrowLeft');
    await expectActive('Reviews');
  });

  test('Opening an accordion panel collapses the one that was open', async ({ page }) => {
    const first = page.getByRole('button', { name: 'What is TestYard?' });
    const second = page.getByRole('button', { name: 'Is it free?' });
    await expect(first).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByTestId('acc-body-1')).toBeVisible();

    await second.click();
    await expect(second).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByTestId('acc-body-2')).toHaveText('Yes, MIT licensed and free forever.');
    await expect(page.getByTestId('acc-body-2')).toBeVisible();
    await expect(first).toHaveAttribute('aria-expanded', 'false');
    await expect(page.getByTestId('acc-body-1')).toBeHidden();

    await second.click();
    await expect(page.getByTestId('acc-body-2')).toBeHidden();
  });
});
