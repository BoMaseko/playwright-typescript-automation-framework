import { type Page, type Locator } from '@playwright/test';
import { LoginPage } from './loginPage';

export class NavigationMenu {
  private readonly menuButton: Locator;
  private readonly logoutButton: Locator;

  constructor(private readonly page: Page) {
    this.menuButton = page.getByRole('button', {
      name: 'Open Menu',
    });

    this.logoutButton = page.locator('[data-test="logout-sidebar-link"]');
  }

  async logout(): Promise<LoginPage> {
    await this.menuButton.click();
    await this.logoutButton.click();

    return new LoginPage(this.page);
  }
}
