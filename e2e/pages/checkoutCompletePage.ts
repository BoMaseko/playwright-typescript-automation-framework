import { expect, Locator, Page } from '@playwright/test';
import { HomePage } from './homePage';

export class CheckoutCompletePage {
  private readonly confirmationMessage: Locator;
  private readonly backToProductsButton: Locator;

  constructor(private readonly page: Page) {
    this.confirmationMessage = page.getByRole('heading', {
      name: 'Thank you for your order!',
    });
    this.backToProductsButton = page.locator('[data-test="back-to-products"]');
  }

  async verifyOrderCompleted(): Promise<void> {
    await expect(this.confirmationMessage).toHaveText('Thank you for your order!');
  }

  async backToProducts(): Promise<HomePage> {
    await this.backToProductsButton.click();
    return new HomePage(this.page);
  }
}
