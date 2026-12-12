import { Locator, Page } from '@playwright/test';
import { CheckoutCompletePage } from './checkoutCompletePage';

export class CheckOutOverviewPage {
  private readonly finishButton: Locator;

  constructor(private readonly page: Page) {
    this.finishButton = page.locator('[data-test="finish"]');
  }

  async clickFinish(): Promise<CheckoutCompletePage> {
    await this.finishButton.click();
    return new CheckoutCompletePage(this.page);
  }
}
