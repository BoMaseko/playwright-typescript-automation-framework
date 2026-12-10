import { test } from '@playwright/test';
import { Env } from '../frameworkConfig/env';
import { LoginPage } from '../pages/loginPage';
//import 'dotenv/config'

console.log('URL:', Env.BASE_URL);
console.log('USERNAME:', JSON.stringify(Env.BASE_USERNAME));
console.log('PASSWORD length:', process.env.SAUCE_PASSWORD?.length);

test('Item Checkout', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await page.goto(Env.BASE_URL);

  await loginPage.login(Env.BASE_USERNAME, Env.BASE_PASSWORD);

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').click();
  await page.locator('[data-test="firstName"]').fill('Melo');
  await page.locator('[data-test="lastName"]').click();
  await page.locator('[data-test="lastName"]').fill('Maseko');
  await page.locator('[data-test="postalCode"]').click();
  await page.locator('[data-test="postalCode"]').press('ArrowDown');
  await page.locator('[data-test="postalCode"]').press('End');
  await page.locator('[data-test="postalCode"]').press('PageUp');
  await page.locator('[data-test="postalCode"]').press('NumLock');
  await page.locator('[data-test="postalCode"]').fill('2198');
  await page.locator('[data-test="continue"]').click();
  await page.locator('[data-test="finish"]').click();
  await page.locator('[data-test="back-to-products"]').click();
  await page.getByRole('button', { name: 'Open Menu' }).click();
  await page.locator('[data-test="logout-sidebar-link"]').click();
});
