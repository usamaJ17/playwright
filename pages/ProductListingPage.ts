import { type Page, type Locator, expect } from '@playwright/test';

export class ProductListingPage {
  readonly page: Page;
  readonly productTitles: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productTitles = page.locator("a.prdocutname");
  }

  async verifyProductTitlesContainText(expectedText: string) {
    const productTitlesCount = await this.productTitles.count();
    for (let i = 0; i < productTitlesCount; i++) {
      const title = await this.productTitles.nth(i).textContent();
      expect(title?.toUpperCase()).toContain(expectedText.toUpperCase());
    }
  }
}
