# GitHub Actions CI/CD Pipeline for Playwright

This document explains the GitHub Actions CI/CD pipeline set up for the Playwright project, including Allure Report generation.

## Workflow File Location
The workflow is defined in: `.github/workflows/playwright.yml`

## Trigger
This workflow is configured to run automatically on:
- Pushes to `main` and `master` branches.
- Pull requests targeting `main` and `master` branches.

## Workflow Steps
The `playwright.yml` workflow consists of a single job named `test` which performs the following steps:

1.  **Checkout Code**: Uses `actions/checkout@v4` to check out your repository code.
2.  **Setup Node.js**: Uses `actions/setup-node@v4` to set up Node.js version 20.
3.  **Install Dependencies**: Runs `npm ci` to install project dependencies. This command is preferred in CI environments for reliable builds as it uses `package-lock.json`.
4.  **Install Playwright Browsers**: Executes `npx playwright install --with-deps` to install the necessary browser binaries and their dependencies.
5.  **Install Allure Dependencies**: Installs `allure-playwright` and `allure-commandline` for report generation.
6.  **Run Playwright Tests**: Initiates the Playwright tests using `npx playwright test --reporter=line,allure-playwright` to generate Allure results.
7.  **Generate Allure Report**: Generates the HTML Allure report from the test results.
8.  **Upload Allure Report**: Uploads the generated `allure-report` directory as a workflow artifact, which can be downloaded from the GitHub Actions run summary. The artifact will be retained for 7 days.

## Timeout
The job has a timeout of 60 minutes. If the tests do not complete within this time, the job will be cancelled.

## How to Use
Simply push your changes or create a pull request to the `main` or `master` branches. GitHub Actions will automatically detect these events and trigger the workflow, running your Playwright tests and generating an Allure report. You can download the report from the artifacts section of the workflow run.