import { expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { applicationData } from '../data/shared.data';

export class HomePage extends BasePage {
  async expectHomePageAvailable() {
    await this.expectPageLoaded();
    await expect(this.page).toHaveTitle(applicationData.expectedTitle);
    await expect(this.page.getByText(applicationData.expectedHeroTitle)).toBeVisible();
    await expect(this.page.getByText(applicationData.expectedInstitutionalText)).toBeVisible();
  }

  async expectTopNavigationVisible() {
    const logo = this.page.getByRole('img', { name: applicationData.topNavigation.logoName }).first();

    await expect(logo).toBeVisible();
    await expect(logo).toBeInViewport();

    for (const buttonName of applicationData.topNavigation.buttonNames) {
      const button = this.page.getByRole('button', { name: buttonName, exact: true }).first();

      await expect(button).toBeVisible();
      await expect(button).toBeInViewport();
    }

    for (const link of applicationData.topNavigation.links) {
      const topLink = this.page.getByRole('link', { name: link.name, exact: true }).first();

      await expect(topLink).toBeVisible();
      await expect(topLink).toBeInViewport();
      await expect(topLink).toHaveAttribute('href', link.href);
    }
  }
}
