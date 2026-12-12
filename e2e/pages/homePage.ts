import { type Page, type Locator } from '@playwright/test';
import { CartPage } from './cartPage';

export class HomePage {
  private readonly addToCartButton: Locator;
  private readonly cartIcon: Locator;

  constructor(private readonly page: Page) {
    this.addToCartButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    this.cartIcon = page.locator('[data-test="shopping-cart-link"]');
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }

  async goToCart(): Promise<CartPage> {
    await this.cartIcon.click();
    return new CartPage(this.page);
  }
}
