import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class FeaturePage extends BasePage {
  readonly mainButton: Locator;
  readonly titleHeader: Locator;

  constructor(page: Page) {
    super(page);
    this.titleHeader = page.getByRole('heading', { level: 1 });
    this.mainButton = page.getByRole('button', { name: /confirmar|avançar/i });
  }

  async performAction(): Promise<void> {
    await this.mainButton.click();
  }
}
