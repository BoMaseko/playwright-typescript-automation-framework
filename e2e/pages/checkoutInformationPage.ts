import { Locator, Page } from '@playwright/test';
import { customerDetails } from '../testdata/sauceLabsInterfaces';
import { CheckOutOverviewPage } from './checkoutOverviewPage';

export class CheckOutInformationPage {
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly postalCodeInput: Locator;
  private readonly continueButton: Locator;

  constructor(private readonly page: Page) {
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
  }

  async fillCustomerDetails(customerDetails: customerDetails): Promise<void> {
    await this.firstNameInput.fill(customerDetails.firstName);
    await this.lastNameInput.fill(customerDetails.lastName);
    await this.postalCodeInput.fill(customerDetails.postalCode);
  }

  async clickContinue(): Promise<CheckOutOverviewPage> {
    await this.continueButton.click();
    return new CheckOutOverviewPage(this.page);
  }
}
