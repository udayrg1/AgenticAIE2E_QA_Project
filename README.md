# Agentic AI E2E QA Projects

Playwright + TypeScript end-to-end test automation projects built with AI assistance:

- **Project A and Project B** use AI agents (**Planner → Generator → Healer**) and MCP servers against [SauceDemo](https://www.saucedemo.com).
- **Project C** is a hand-written hybrid framework for OrangeHRM, restructured using AI prompts.

## Projects Overview

| Aspect | [Project A](./Project_A_built_using_AI_Agents/) | [Project B](./Project_B_built_using_AI_Agents/) | [Project C](https://github.com/udayrg1/HybridFramework) |
| --- | --- | --- | --- |
| **Focus** | SauceDemo **Login** flow (framework + POM foundation) | SauceDemo **Checkout** flow (**SCRUM-101**) | OrangeHRM 2.5.0.2 **login** and **add employee** flows |
| **Workflow** | Planner → Generator → Healer (Playwright Test MCP) | Full 7-step E2E workflow: User Story → Test Plan → Exploratory Testing → Automation → Healing → Report → Git Commit | Hand-written framework, then improved with AI prompts (Claude Code) |
| **Architecture** | Page Object Model (`src/pages/`), custom fixtures (`src/fixtures/base.ts`), external test data (`tests/data/users.json`) | Suite-based tests (`tests/saucedemo-checkout/`) with shared helper functions (`helpers.ts`) | Hybrid: Page Object Model with inheritance, fixtures, Excel and JSON data, separate locators and assertions, saved login session |
| **Browsers** | Chromium (`Desktop Chrome`) | Chromium, Firefox, WebKit | Chromium (`Desktop Chrome`) |
| **MCP Servers** | `playwright-test` | `playwright`, `playwright-test`, `github` | None |
| **Test Status** | Baseline + Scenario 1.1 automated (`tests/seed.spec.ts`, `tests/auth/standard-login.spec.ts`); Scenarios 1.2–1.5 planned | 24 planned scenarios (27 test definitions / 81 runs across 3 browsers): **72 passed, 0 failed, 9 skipped (`test.fixme`)**; 4 defects logged (`BUG-001`–`BUG-004`) | 14 tests automated: 4 login, 1 single employee, 9 data-driven from Excel |
| **Documentation** | [`README.md`](./Project_A_built_using_AI_Agents/README.md), [`AGENTS.md`](./Project_A_built_using_AI_Agents/AGENTS.md) | [`README.md`](./Project_B_built_using_AI_Agents/README.md), [`QAEnd2EndPromptFile.md`](./Project_B_built_using_AI_Agents/QAEnd2EndPromptFile.md) | `README.md` inside the project |

## Project_C_built_using_AI_Prompts

A hybrid test framework for **OrangeHRM 2.5.0.2**, written with Playwright and TypeScript. It was first written by hand, then restructured using AI prompts with Claude Code.

> The code is kept in a separate private repository, [`HybridFramework`](https://github.com/udayrg1/HybridFramework), so it is not included here.

**What it tests**

| Spec | Tests | What is checked |
| --- | --- | --- |
| `tests/LoginPage.spec.ts` | 4 | Company logo, employee image, introduction text and login |
| `tests/addOneEmployee.spec.ts` | 1 | Adds one employee from a JSON file and verifies it was saved |
| `tests/addMultipleEmployee.spec.ts` | 9 | Adds each employee from an Excel file and verifies it was saved |

**What the AI prompts changed**

| Prompt, summarised | Result |
| --- | --- |
| Use inheritance to access pages | `BasePage` and `FramePage` parent classes |
| Use only locators and assertions, not XPath or CSS | Playwright locators and web-first assertions |
| Replace `waitForTimeout` with assertions | No fixed waits |
| Add an auth folder if needed | Logs in once and reuses the session |
| Separate the files | Pages, locators, assertions, fixtures, test data, utilities, config and CI/CD each have their own place |
| Add Allure reports | Allure report alongside the Playwright HTML report |

## Repository Structure

```text
AgenticAIE2E_QA_Project/
├── README.md
├── Project_A_built_using_AI_Agents/  # Login flow & POM-based Agentic QA setup
│   ├── .github/
│   │   ├── agents/                   # Planner, Generator, and Healer agents
│   │   ├── workflows/                # CI & Copilot setup workflows
│   │   └── copilot-instructions.md   # Agent rules (mirrors AGENTS.md)
│   ├── .vscode/mcp.json              # Playwright Test MCP server config
│   ├── specs/                        # Markdown test plans (saucedemo-login.md)
│   ├── src/
│   │   ├── fixtures/                 # Custom base test fixture (base.ts)
│   │   ├── pages/                    # BasePage, LoginPage, InventoryPage
│   │   └── utils/                    # Shared helpers
│   ├── tests/                        # seed.spec.ts, auth/standard-login.spec.ts, data/users.json
│   ├── AGENTS.md                     # Coding & locator rules for AI agents
│   ├── playwright.config.ts
│   └── README.md
├── Project_B_built_using_AI_Agents/  # Checkout flow (SCRUM-101) 7-step QA workflow
│   ├── .github/
│   │   ├── agents/                   # Planner, Generator, and Healer agents
│   │   └── workflows/                # CI & Copilot setup workflows
│   ├── .vscode/mcp.json              # Playwright, Playwright Test & GitHub MCP config
│   ├── specs/                        # saucedemo-checkout-test-plan.md (24 scenarios, 7 suites)
│   ├── test-results/                 # Execution report & exploratory screenshots
│   ├── tests/
│   │   ├── seed.spec.ts
│   │   └── saucedemo-checkout/       # 7 checkout spec files + helpers.ts
│   ├── user-stories/                 # SCRUM-101-ecommerce-checkout.md
│   ├── QAEnd2EndPromptFile.md        # Natural-language prompts for Steps 1–7
│   ├── playwright.config.ts          # Base URL + Chromium/Firefox/WebKit; outputDir: ./test-artifacts
│   └── README.md
└── Project_C_built_using_AI_Prompts/ # OrangeHRM hybrid framework (separate repository)
    ├── .github/workflows/            # CI pipeline
    ├── auth/                         # Logs in once and saves the session
    ├── config/                       # URL, credentials, file paths
    ├── Pages/                        # Page classes (BasePage, FramePage and pages)
    ├── locators/                     # All locators
    ├── assertions/                   # All assertions
    ├── fixtures/                     # Page object fixtures
    ├── tests/                        # Login and add-employee specs
    ├── test-data/                    # JSON test data
    ├── EmpInfo/ and EmpPhotos/       # Excel data and employee photos
    ├── utils/                        # Excel reader and shared flows
    ├── playwright.config.ts
    └── README.md
```

## Tech Stack

- **Test Runner:** Playwright (`@playwright/test` `^1.66.1`) & TypeScript
- **Runtime:** Node.js 18+ (20+ recommended for Project A; Project C needs 22.18+)
- **Reporting:** Playwright HTML Reporter (plus a Markdown execution report and screenshots in Project B, and Allure in Project C)
- **CI:** Each project includes a GitHub Actions workflow (`.github/workflows/playwright.yml`). GitHub runs it only when that project folder is the root of its own repository
- **AI:** Custom GitHub Copilot agents in Projects A and B (`playwright-test-planner`, `playwright-test-generator`, `playwright-test-healer`); AI prompts with Claude Code in Project C
- **Target Apps:** [SauceDemo](https://www.saucedemo.com) for Projects A and B (demo user: `standard_user` / `secret_sauce`); a locally hosted OrangeHRM 2.5.0.2 for Project C

## Quick Start

Each project manages its own `package.json` and `node_modules`. Run commands from inside the respective project folder.

### Project A (Login Suite)

```bash
cd Project_A_built_using_AI_Agents
npm ci
npx playwright install --with-deps chromium
npx playwright test
npx playwright show-report
```

Filter by tag (for example `@smoke`):

```bash
npx playwright test --grep @smoke
```

### Project B (Checkout Suite – SCRUM-101)

```bash
cd Project_B_built_using_AI_Agents
npm ci
npx playwright install
npx playwright test tests/saucedemo-checkout
npx playwright show-report
```

Run a single browser or suite:

```bash
npx playwright test tests/saucedemo-checkout --project=chromium
npx playwright test tests/saucedemo-checkout/order-overview.spec.ts
```

> **Note:** In Project B, raw Playwright run artifacts are written to `test-artifacts/` so the committed `test-results/` report and screenshots are preserved.

### Project C (OrangeHRM Hybrid Framework)

Requires OrangeHRM 2.5.0.2 running at `http://127.0.0.1/orangehrm-2.5.0.2/`.

```bash
cd Project_C_built_using_AI_Prompts
npm ci
npx playwright install chromium
npm test
npm run report:allure
```

Run one group of tests:

```bash
npm run test:login
npm run test:employees
```

> **Note:** The add-employee tests save real records, and OrangeHRM rejects an employee ID that already exists. Delete those employees or change the IDs before running them again.

## Key Links

- **Project A**
  - [Project A README](./Project_A_built_using_AI_Agents/README.md)
  - [Login Test Plan](./Project_A_built_using_AI_Agents/specs/saucedemo-login.md)
  - [AI Agent Rules](./Project_A_built_using_AI_Agents/AGENTS.md)
- **Project B**
  - [Project B README](./Project_B_built_using_AI_Agents/README.md)
  - [User Story (SCRUM-101)](./Project_B_built_using_AI_Agents/user-stories/SCRUM-101-ecommerce-checkout.md)
  - [Checkout Test Plan](./Project_B_built_using_AI_Agents/specs/saucedemo-checkout-test-plan.md)
  - [7-Step Workflow Prompts](./Project_B_built_using_AI_Agents/QAEnd2EndPromptFile.md)
  - [Execution Report & Defects Log](./Project_B_built_using_AI_Agents/test-results/SCRUM-101-checkout-test-report.md)
- **Project C**
  - [HybridFramework repository](https://github.com/udayrg1/HybridFramework) (private)

## Security Note

Do not commit real secrets or tokens to `.vscode/mcp.json` or any tracked file. `Project_B_built_using_AI_Agents/.vscode/mcp.json` uses `<YOUR_GITHUB_TOKEN>` as a placeholder for the GitHub MCP server header.
