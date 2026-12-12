import { type Page, type Locator } from '@playwright/test';
import { CheckOutInformationPage } from './checkoutInformationPage';

export class CartPage {
  private readonly checkOutButton: Locator;

  constructor(private readonly page: Page) {
    this.checkOutButton = page.locator('[data-test="checkout"]');
  }

  async proceedToCheckout(): Promise<CheckOutInformationPage> {
    await this.checkOutButton.click();
    return new CheckOutInformationPage(this.page);
  }
}
