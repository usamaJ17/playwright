import { type Page, type Locator, expect } from "@playwright/test";

export class HomePage {
  readonly page: Page;
  readonly skincareMenu: Locator;
  readonly eyesCategory: Locator;
  readonly currencyDropdown: Locator;
  readonly euroCurrencyOption: Locator;
  readonly gbpCurrencyOption: Locator;
  readonly priceElements: Locator;

  constructor(page: Page) {
    this.page = page;
    this.skincareMenu = page.locator(
      "a[href='https://automationteststore.com/index.php?rt=product/category&path=43']"
    );
    this.eyesCategory = page.locator("a[href$='product/category&path=43_47']");
    this.currencyDropdown = page.locator(
      "ul.nav.language.pull-left > li > a.dropdown-toggle"
    );
    this.euroCurrencyOption = page.locator(
      "ul.dropdown-menu.currency > li > a[href*='currency=EUR']"
    );
    this.gbpCurrencyOption = page.locator(
      "ul.dropdown-menu.currency > li > a[href*='currency=GBP']"
    );
    this.priceElements = page.locator(".price div");
  }

  async navigateToHomePage() {
    await this.page.goto("https://automationteststore.com/");
    await this.page.waitForLoadState("domcontentloaded");
  }

  async hoverOnSkincareMenu() {
    await this.skincareMenu.hover();
  }

  async clickEyesCategory() {
    await this.eyesCategory.click();
    await this.page.waitForLoadState("domcontentloaded");
  }
  async clickCurrencyDropdown() {
    await this.currencyDropdown.click();
  }

  async selectCurrency(currency: "EUR" | "GBP") {
    if (currency === "EUR") {
      await this.euroCurrencyOption.click();
    } else if (currency === "GBP") {
      await this.gbpCurrencyOption.click();
    }
    await this.page.waitForLoadState("networkidle");
  }

  async verifyPriceCurrency(expectedCurrencySymbol: string) {
    // Wait for at least one price element to be visible and contain the expected text.
    // This handles cases where prices might update asynchronously.
    await expect(this.priceElements.first()).toContainText(
      expectedCurrencySymbol
    );
    const priceTexts = await this.priceElements.allTextContents();
    for (const text of priceTexts) {
      expect(text).toContain(expectedCurrencySymbol);
    }
  }
}
