import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.flipkart.com/search?q=shoes&otracker=search&otracker1=search&marketplace=FLIPKART&as-show=on&as=off');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link').filter({ hasText: /^$/ }).nth(2).click();
  const page1 = await page1Promise;
  await page1.locator('._1psv1zeb9._1psv1ze0._1psv1zeku > div > div > div:nth-child(2)').first().click();
  await page1.locator('div:nth-child(4) > div > .css-g5y9jx > div > div > ._1psv1zeb9._1psv1ze0._1psv1zeil > ._1psv1zeb9._1psv1ze0._7dzyg20 > ._1psv1zeb9._1psv1ze0._1o6mltlk1._1o6mltlf0._1o6mltl4y._1o6mltl9z._7dzyg24y').click();
  await page1.locator('._1psv1zeb9._1psv1ze0._1psv1ze90._1psv1ze6r._1psv1ze36._1psv1ze53 > div > div > div:nth-child(2)').click();
  await page1.getByRole('link', { name: 'Cart 1 Cart' }).click();
});