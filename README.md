# Agentic AI E2E QA Projects

This repository contains two Playwright + TypeScript end-to-end test automation projects built around agentic AI QA workflows (**Planner → Generator → Healer**) and MCP servers against [SauceDemo](https://www.saucedemo.com).

## Projects Overview

| Aspect | [`Project_A`](./Project_A/) | [`Project_B`](./Project_B/) |
| --- | --- | --- |
| **Focus** | SauceDemo **Login** flow (framework + POM foundation) | SauceDemo **Checkout** flow (**SCRUM-101**) |
| **Workflow** | Planner → Generator → Healer (Playwright Test MCP) | Full 7-step E2E workflow: User Story → Test Plan → Exploratory Testing → Automation → Healing → Report → Git Commit |
| **Architecture** | Page Object Model (`src/pages/`), custom fixtures (`src/fixtures/base.ts`), external test data (`tests/data/users.json`) | Suite-based tests (`tests/saucedemo-checkout/`) with shared helper functions (`helpers.ts`) |
| **Browsers** | Chromium (`Desktop Chrome`) | Chromium, Firefox, WebKit |
| **MCP Servers** | `playwright-test` | `playwright`, `playwright-test`, `github` |
| **Test Status** | Baseline + Scenario 1.1 automated (`tests/seed.spec.ts`, `tests/auth/standard-login.spec.ts`); Scenarios 1.2–1.5 planned | 24 planned scenarios (27 test definitions / 81 runs across 3 browsers): **72 passed, 0 failed, 9 skipped (`test.fixme`)**; 4 defects logged (`BUG-001`–`BUG-004`) |
| **Documentation** | [`Project_A/README.md`](./Project_A/README.md), [`AGENTS.md`](./Project_A/AGENTS.md) | [`Project_B/README.md`](./Project_B/README.md), [`QAEnd2EndPromptFile.md`](./Project_B/QAEnd2EndPromptFile.md) |

## Repository Structure

```text
AgenticAIE2E_QA_Project/
├── README.md
├── Project_A/                        # Login flow & POM-based Agentic QA setup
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
└── Project_B/                        # Checkout flow (SCRUM-101) 7-step QA workflow
    ├── .github/
    │   ├── agents/                   # Planner, Generator, and Healer agents
    │   └── workflows/                # CI & Copilot setup workflows
    ├── .vscode/mcp.json              # Playwright, Playwright Test & GitHub MCP config
    ├── specs/                        # saucedemo-checkout-test-plan.md (24 scenarios, 7 suites)
    ├── test-results/                 # Execution report & exploratory screenshots
    ├── tests/
    │   ├── seed.spec.ts
    │   └── saucedemo-checkout/       # 7 checkout spec files + helpers.ts
    ├── user-stories/                 # SCRUM-101-ecommerce-checkout.md
    ├── QAEnd2EndPromptFile.md        # Natural-language prompts for Steps 1–7
    ├── playwright.config.ts          # Base URL + Chromium/Firefox/WebKit; outputDir: ./test-artifacts
    └── README.md
```

## Tech Stack

- **Test Runner:** Playwright (`@playwright/test` `^1.66.1`) & TypeScript
- **Runtime:** Node.js 18+ (20+ recommended for `Project_A`)
- **Reporting:** Built-in Playwright HTML Reporter (plus Markdown execution report & screenshots in `Project_B`)
- **CI:** GitHub Actions (`.github/workflows/playwright.yml` in each project)
- **AI Agents:** Custom GitHub Copilot agents (`playwright-test-planner`, `playwright-test-generator`, `playwright-test-healer`)
- **Target App:** [https://www.saucedemo.com](https://www.saucedemo.com) (demo user: `standard_user` / `secret_sauce`)

## Quick Start

Each project manages its own `package.json` and `node_modules`. Run commands from inside the respective project folder.

### Project_A (Login Suite)

```bash
cd Project_A
npm ci
npx playwright install --with-deps chromium
npx playwright test
npx playwright show-report
```

Filter by tag (for example `@smoke`):

```bash
npx playwright test --grep @smoke
```

### Project_B (Checkout Suite – SCRUM-101)

```bash
cd Project_B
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

> **Note:** In `Project_B`, raw Playwright run artifacts are written to `test-artifacts/` so the committed `test-results/` report and screenshots are preserved.

## Key Links

- **Project_A**
  - [Project_A README](./Project_A/README.md)
  - [Login Test Plan](./Project_A/specs/saucedemo-login.md)
  - [AI Agent Rules](./Project_A/AGENTS.md)
- **Project_B**
  - [Project_B README](./Project_B/README.md)
  - [User Story (SCRUM-101)](./Project_B/user-stories/SCRUM-101-ecommerce-checkout.md)
  - [Checkout Test Plan](./Project_B/specs/saucedemo-checkout-test-plan.md)
  - [7-Step Workflow Prompts](./Project_B/QAEnd2EndPromptFile.md)
  - [Execution Report & Defects Log](./Project_B/test-results/SCRUM-101-checkout-test-report.md)

## Security Note

Do not commit real secrets or tokens to `.vscode/mcp.json` or any tracked file. `Project_B/.vscode/mcp.json` uses `<YOUR_GITHUB_TOKEN>` as a placeholder for the GitHub MCP server header.
