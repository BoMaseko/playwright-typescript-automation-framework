import { test, expect } from '@playwright/test';

import { Env } from '../frameworkConfig/env';
import { LoginPage } from '../pages/loginPage';
import { HomePage } from '../pages/homePage';
import { NavigationMenu } from '../pages/navigationMenuPage';
import { getRandomCustomerDetails } from '../testdata/random';

test('Customer can successfully checkout an item', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const navigationMenu = new NavigationMenu(page);

  // Login
  await page.goto(Env.BASE_URL);
  await loginPage.login(Env.BASE_USERNAME, Env.BASE_PASSWORD);

  // Add product to cart
  const homePage = new HomePage(page);
  await homePage.addToCart();

  // Navigate to checkout
  const cartPage = await homePage.goToCart();
  const checkoutInformationPage = await cartPage.proceedToCheckout();

  // Enter customer details
  const customer = getRandomCustomerDetails();
  await checkoutInformationPage.fillCustomerDetails(customer);

  // Review and complete order
  const checkoutOverviewPage = await checkoutInformationPage.clickContinue();

  const checkoutCompletePage = await checkoutOverviewPage.clickFinish();

  // Verify successful checkout
  await checkoutCompletePage.verifyOrderCompleted();

  // Return to products and logout
  await checkoutCompletePage.backToProducts();
  await navigationMenu.logout();

  // Verify logout
  await expect(page.getByPlaceholder('Username')).toBeVisible();
});
