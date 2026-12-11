import { Locator, Page } from '@playwright/test';

export class DashboardPage {
  readonly dashboardHeading: Locator;

  constructor(private readonly page: Page) {
    this.dashboardHeading = page.getByRole('heading', { name: 'Dashboard', level: 6 });
  }
}
