# Project C: OrangeHRM Hybrid Test Framework (built using AI prompts)

Automated UI tests for **OrangeHRM 2.5.0.2**, written with **Playwright** and **TypeScript**.

The framework was first written by hand, then restructured with an AI assistant through plain-language prompts. See [How AI prompts were used](#how-ai-prompts-were-used).

## Contents

- [What is tested](#what-is-tested)
- [Why it is a hybrid framework](#why-it-is-a-hybrid-framework)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [How a test works](#how-a-test-works)
- [Design rules](#design-rules)
- [Test data](#test-data)
- [Reports and screenshots](#reports-and-screenshots)
- [CI/CD](#cicd)
- [Troubleshooting](#troubleshooting)
- [How AI prompts were used](#how-ai-prompts-were-used)

## What is tested

| Spec | Test cases | What is checked |
| --- | --- | --- |
| `tests/LoginPage.spec.ts` | 4 | Company logo, employee image, introduction text, successful login (each test also checks the page title) |
| `tests/addOneEmployee.spec.ts` | 1 | Adds one employee from a JSON file |
| `tests/addMultipleEmployee.spec.ts` | 1 per Excel row | Adds each employee listed in the Excel file |

Both add-employee specs check that the saved details are correct and that the employee can be found by ID in the employee list.

## Why it is a hybrid framework

It combines several test design approaches:

| Approach | Where to find it |
| --- | --- |
| Page Object Model with inheritance | `Pages/` |
| Data-driven testing (Excel and JSON) | `EmpInfo/`, `test-data/`, `utils/excelReader.ts` |
| Playwright fixtures | `fixtures/pageFixtures.ts` |
| Reusable business flows | `utils/addEmployeeFlow.ts` |
| Central locators and assertions | `locators/`, `assertions/` |

## Getting started

### Prerequisites

- Node.js 22.18 or later
- OrangeHRM 2.5.0.2 running, by default at `http://127.0.0.1/orangehrm-2.5.0.2/`
- An OrangeHRM admin user, by default `playwright` / `playwright`

### Install

Run every command **from inside this folder**. File paths such as `EmpInfo/empData.xlsx` are read relative to it.

```bash
cd Project_C_built_using_AI_Prompts
npm ci
npx playwright install chromium
```

### Run the tests

| Command | What it runs |
| --- | --- |
| `npm test` | All tests |
| `npm run test:login` | Login page tests only |
| `npm run test:employees` | Add-employee tests only |
| `npx playwright test tests/addOneEmployee.spec.ts` | A single spec file |
| `npx playwright test --project=login --headed` | With the browser visible |
| `npm run report` | Opens the last Playwright HTML report |
| `npm run report:allure` | Builds and opens the Allure report |
| `npm run typecheck` | Checks the TypeScript code without running tests |

> **Before running the add-employee tests:** they save real records. OrangeHRM rejects an employee ID that already exists, so delete those employees or change the IDs before running them again.

### Change the settings

The defaults work for a local installation. To change them, copy `.env.example` to `.env` and edit it. `.env` is not committed to Git.

| Variable | Meaning | Default |
| --- | --- | --- |
| `BASE_URL` | OrangeHRM address | `http://127.0.0.1/orangehrm-2.5.0.2/` |
| `APP_USERNAME` | Login name | `playwright` |
| `APP_PASSWORD` | Password | `playwright` |
| `EMPLOYEE_FILE` | Excel file with the employees | `EmpInfo/empData.xlsx` |

## Project structure

```text
Project_C_built_using_AI_Prompts/
├── auth/
│   └── auth.setup.ts            # Logs in once and saves the session
├── config/
│   └── env.ts                   # URL, credentials, file paths
├── Pages/                       # Page classes only: the actions on each screen
│   ├── BasePage.ts              # Parent of every page
│   ├── FramePage.ts             # Parent of pages shown inside the iframe
│   ├── LoginPage.ts
│   ├── PimPage.ts               # Home page and top menu
│   ├── AddEmployeePage.ts
│   ├── ReviewPage.ts            # Employee details after saving
│   └── EmployeeListPage.ts
├── locators/
│   └── locators.ts              # Every locator
├── assertions/
│   └── assertions.ts            # Every assertion
├── fixtures/
│   └── pageFixtures.ts          # Gives each test its page objects
├── tests/                       # Spec files
├── test-data/                   # JSON data: single employee, expected page text
├── EmpInfo/empData.xlsx         # Employees for the data-driven test
├── EmpPhotos/                   # Photos uploaded for employees
├── utils/                       # Excel reader, Employee type, add-employee flow
├── .github/workflows/           # CI pipeline
├── allurerc.mjs                 # Allure report settings
└── playwright.config.ts         # Projects, reporters, shared settings
```

## How a test works

```text
spec  →  fixture  →  page object  →  locators   (where an element is)
                                  →  assertions (what must be true)
```

1. A **spec** asks for the pages it needs, such as `loginPage`.
2. The **fixture** creates that page object.
3. The **page object** performs the actions.
4. It finds elements through `locators.ts` and checks results through `assertions.ts`.

```ts
test('Check the orange HRM logo', async ({ loginPage }) => {
    await loginPage.expectCompanyLogo();
});
```

### Inheritance

```text
BasePage                 open a URL, take a screenshot
├── LoginPage
├── PimPage
└── FramePage            work inside the "rightMenu" iframe, Back button
    ├── AddEmployeePage
    ├── ReviewPage
    └── EmployeeListPage
```

### Login session

The login is handled by three Playwright projects in `playwright.config.ts`:

| Project | Purpose |
| --- | --- |
| `setup` | Runs `auth/auth.setup.ts`, which logs in and saves the session to `playwright/.auth/user.json` |
| `login` | Login page tests, which start logged out |
| `chromium` | All other tests, which reuse the saved session |

## Design rules

- **Locators** use Playwright's `getByRole`, `getByText` and `getByTestId`. There are no XPath or CSS selectors.
- **`getByTestId` reads the `name` attribute.** This old application has no test IDs, and some fields have no label, so `testIdAttribute` is set to `name`.
- **No fixed waits.** There is no `waitForTimeout`; assertions wait until the page is ready.
- **Page classes hold actions only.** Locators and assertions live in their own files.
- **One test at a time, with no retries.** All tests share one database, and a retry could add an employee twice.

### Adding a new page

1. Add its locators to `locators/locators.ts`.
2. Add its assertions to `assertions/assertions.ts`.
3. Create a class in `Pages/` that extends `BasePage`, or `FramePage` if it appears inside the iframe.
4. Register it in `fixtures/pageFixtures.ts`.

## Test data

The multiple-employee test reads the `empDetails` sheet of `EmpInfo/empData.xlsx`:

| Excel column | Form field |
| --- | --- |
| `Empid` | Code |
| `EmpFirst` | Last Name |
| `EmpLast` | First Name |
| `EmpMid` | Middle Name |
| `EmiNick` | Nick Name |

`EmpFirst` goes into **Last Name** and `EmpLast` into **First Name**. This keeps the behaviour of the original framework; the mapping is in `utils/excelReader.ts`.

Each row needs a photo named after its `EmpFirst` value, for example `EmpPhotos/Livia.jpg`.

The single-employee test reads `test-data/employee.json`.

## Reports and screenshots

| Output | Location |
| --- | --- |
| Playwright HTML report | `playwright-report/` |
| Allure raw results | `allure-results/` |
| Allure report | `allure-report/index.html` |
| Screenshot and trace of a failed test | `test-results/` |
| Screenshots before and after saving | `test-proofs/` |

These folders are not committed to Git.

### Allure report

```bash
npm test                  # run the tests
npm run report:allure     # build the report and open it (press Ctrl+C to stop)
```

Run the second command even if some tests fail. `npm test`, `npm run test:login` and `npm run test:employees` clear the previous Allure results first. If you run `npx playwright test` directly, run `npm run allure:clean` first, or old and new results are mixed in one report.

The report is one self-contained file, so it also opens by double-clicking it. It uses Allure 3, which does not need Java.

## CI/CD

The pipeline is in `.github/workflows/playwright.yml`. It runs on pushes and pull requests to `main` or `master`, and can be started manually.

| Job | Runs on | Purpose |
| --- | --- | --- |
| `typecheck` | GitHub's machines | Checks the TypeScript code |
| `e2e` | A self-hosted runner | Runs the tests and uploads the Playwright and Allure reports |

To set it up:

1. Register a self-hosted runner on a machine that can reach OrangeHRM.
2. Add the repository variable `BASE_URL`.
3. Add the secrets `APP_USERNAME` and `APP_PASSWORD`.

GitHub only runs workflows found at the root of a repository, so this folder must be the root of its own repository for the pipeline to run. There is no deployment step, because this project contains only tests.

## Troubleshooting

| Problem | Cause | Fix |
| --- | --- | --- |
| `ENOENT ... empData.xlsx` | The command was run from another folder | `cd` into this folder first |
| `Failed to Add. Duplicate Employee Code Entered` on the screenshot, and `Personal Details` not found in the error | The employee ID already exists | Delete the employee or change the ID |
| `ERR_CONNECTION_REFUSED` | OrangeHRM is not running | Start the web server and database |
| `Executable doesn't exist` | The browser is not installed | `npx playwright install chromium` |

## How AI prompts were used

The starting point was a hand-written framework with page classes, fixtures and test data. It was then improved by prompting an AI assistant (Claude Code):

| Prompt, summarised | Result |
| --- | --- |
| Use inheritance to access pages | `BasePage` and `FramePage` parent classes |
| Use only locators and assertions, not XPath or CSS | Playwright locators and web-first assertions |
| Replace `waitForTimeout` with assertions | No fixed waits |
| Add an auth folder if the project needs one | `auth/` with a saved login session |
| Separate specs, pages, fixtures, test data, utilities, config and CI/CD | The folder structure above |
| Keep locators and assertions in their own files, and only page classes in `Pages/` | `locators/` and `assertions/` |
