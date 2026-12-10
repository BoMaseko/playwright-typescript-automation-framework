import { type Page, type Locator } from '@playwright/test';

export class LoginPage {
  private readonly userNameTextBox: Locator;
  private readonly passwordTextBox: Locator;
  private readonly loginButton: Locator;

  constructor(private readonly page: Page) {
    this.userNameTextBox = page.getByPlaceholder('Username');
    this.passwordTextBox = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  async login(username: string, password: string): Promise<void> {
    await this.userNameTextBox.fill(username);
    await this.passwordTextBox.fill(password);
    await this.loginButton.click();
  }
}
