import { test, expect } from '@playwright/test';

test('Chrome CPU is found by header name although columns and values change', { tag: ['@regression', '@tables'] }, async ({ page }) => {
  await page.goto('/practice/table-dynamic');
  const table = page.getByTestId('sys-table');

  // Column order is shuffled on every draw, so look the column up by its header each time.
  const chromeCpu = async () => {
    const headers = await table.getByRole('columnheader').allInnerTexts();
    expect([...headers].sort()).toEqual(['CPU', 'Disk', 'Memory', 'Name', 'Network']);
    const row = table.getByRole('row').filter({ has: page.getByRole('cell', { name: 'Chrome', exact: true }) });
    return row.getByRole('cell').nth(headers.indexOf('CPU')).innerText();
  };

  await expect(table).toBeVisible();
  for (let draw = 0; draw < 5; draw++) {
    const cpu = await chromeCpu();
    expect(cpu).toMatch(/^\d{1,2}%$/);
    await expect(page.getByTestId('chrome-cpu')).toHaveText(`Chrome CPU: ${cpu}`);
    await page.getByRole('button', { name: 'Refresh' }).click();
  }
});
