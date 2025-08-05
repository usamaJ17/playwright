import { test, expect } from "@playwright/test";
import { HomePage } from "../../pages/HomePage";
import { ProductListingPage } from "../../pages/ProductListingPage";

test.describe("Verify Eyes Category", () => {
  test("smoke_ats_001: Verify Eyes Category in Skincare Shows Correct Products", async ({
    page,
  }) => {
    const homePage = new HomePage(page);
    const productListingPage = new ProductListingPage(page);

    await test.step("Navigate to the Automation Test Store homepage", async () => {
      await homePage.navigateToHomePage();
    });

    await test.step('Hover over the "Skincare" menu option in the top navigation bar', async () => {
      await homePage.hoverOnSkincareMenu();
    });

    await test.step('Click the "Eyes" option from dropdown', async () => {
      await homePage.clickEyesCategory();
    });

    await test.step("Verify that all product titles contain the word 'EYE'", async () => {
      await productListingPage.verifyProductTitlesContainText("EYE");
    });
  });
});
