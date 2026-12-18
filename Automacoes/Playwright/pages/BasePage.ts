import { Page, Locator } from '@playwright/test';

export abstract class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateTo(path: string = '/'): Promise<void> {
    await this.page.goto(path);
  }

  async waitForUrl(urlPattern: string | RegExp): Promise<void> {
    await this.page.waitForURL(urlPattern);
  }

  getBottomSheet(): Locator {
    return this.page.locator('[role="dialog"], [data-testid="bottom-sheet"]');
  }

  getSnackbar(): Locator {
    return this.page.locator('[role="alert"], [data-testid="snackbar"]');
  }
}
