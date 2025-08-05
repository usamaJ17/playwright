### Local Allure Report Setup

Allure reports provide comprehensive and interactive test results. Follow these steps to set up and view Allure reports locally.

#### 1. Configure Playwright

The `playwright.config.ts` file has been updated to include `allure-playwright` as a reporter. The relevant part of your configuration should look like this:

```typescript
reporter: [['list'], ['allure-playwright']],
```

#### 2. Install Dependencies

You need to install the `allure-playwright` package and `allure-commandline` which is used to generate and serve the reports. Run the following command in your project's root directory:

```bash
npm install --save-dev allure-playwright allure-commandline
```

#### 3. Run Tests and Generate Report

After installing the dependencies, you can run your Playwright tests and then generate and open the Allure report using the following commands:

```bash
npx playwright test && npx allure generate allure-results --clean && npx allure open allure-report
```

*   `npx playwright test`: Runs your Playwright tests.
*   `npx allure generate allure-results --clean`: Generates the Allure report from the test results. The `--clean` flag ensures that the previous report is cleaned before generating a new one.
*   `npx allure open allure-report`: Opens the generated Allure report in your default web browser.

#### 4. Java Runtime Environment (JRE) Requirement

`allure-commandline` requires Java Runtime Environment (JRE) to be installed on your system. If you don't have JRE installed, or if you encounter issues running the Allure commands, please install JRE and ensure it's correctly configured in your system's PATH.

For more details on installing JRE, refer to the official Oracle Java documentation or OpenJDK documentation.