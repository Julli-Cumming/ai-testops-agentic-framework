import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.getByRole('textbox', { name: /e-mail|cpf|usuário/i });
    this.passwordInput = page.getByRole('textbox', { name: /senha/i });
    this.submitButton = page.getByRole('button', { name: /entrar|acessar/i });
    this.errorMessage = page.getByRole('alert');
  }

  async login(email: string, pass: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(pass);
    await this.submitButton.click();
  }
}
