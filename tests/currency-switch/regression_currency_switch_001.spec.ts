import { test, expect } from "@playwright/test";
import { HomePage } from "../../pages/HomePage";

test.describe("Currency Switch Validation", () => {
  test("regression_currency_switch_001: Full Currency Switch Validation", async ({
    page,
  }) => {
    const homePage = new HomePage(page);

    await test.step("Navigate to Automation Test Store homepage.", async () => {
      await homePage.navigateToHomePage();
    });

    await test.step("Verify all visible prices are in $00.00 format initially.", async () => {
      await homePage.verifyPriceCurrency("$");
    });

    await test.step("Click on the currency dropdown.", async () => {
      await homePage.clickCurrencyDropdown();
    });

    await test.step("Switch currency to Euro.", async () => {
      await homePage.selectCurrency("EUR");
    });

    await test.step("Verify all visible prices switch to 00.00€ format after Euro switch.", async () => {
      await homePage.verifyPriceCurrency("€");
    });

    await test.step("Click on the currency dropdown again.", async () => {
      await homePage.clickCurrencyDropdown();
    });

    await test.step("Switch currency to Pound Sterling.", async () => {
      await homePage.selectCurrency("GBP");
    });

    await test.step("Verify all visible prices switch to £00.00 format after GBP switch.", async () => {
      await homePage.verifyPriceCurrency("£");
    });
  });
});
