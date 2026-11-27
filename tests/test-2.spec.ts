import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demoapps.qspiders.com/ui/datePick?sublist=0');
  await page.goto('https://demoapps.qspiders.com/ui/datePick?sublist=0');
  await page.getByRole('textbox', { name: 'Select A Date' }).click();
  await page.getByRole('option', { name: 'Choose Thursday, November 5th,' }).click();
  await page.getByRole('link', { name: 'Dropdown DatePicker' }).click();
  await page.locator('.relative.flex.items-center').first().click();
  await page.getByRole('img').first().click();
  await page.getByRole('option', { name: 'Choose Thursday, November 26th,' }).click();
  await page.locator('#options').selectOption('DataBase');
  await page.goto('https://demoapps.qspiders.com/database');
});