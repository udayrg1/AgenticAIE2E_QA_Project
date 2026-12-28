# Agentic AI E2E QA Workflow

Playwright + TypeScript end-to-end test automation framework using an agentic AI workflow (**Planner → Generator → Healer**) via the Playwright Test MCP server and custom GitHub Copilot agents.

**Target app:** [SauceDemo](https://www.saucedemo.com)

## Stack

- Playwright (`@playwright/test` `^1.66.1`) & TypeScript
- Node.js 20+ (Chromium project)
- Built-in HTML reporter & GitHub Actions CI
- Playwright Test MCP server (`.vscode/mcp.json`)

## Structure

```text
.github/agents/      # Planner, Generator, and Healer agent definitions
.github/workflows/   # CI (playwright.yml) and Copilot setup
.vscode/mcp.json     # Playwright Test MCP server config
specs/               # Markdown test plans (saucedemo-login.md)
src/fixtures/        # Custom base test fixture (base.ts)
src/pages/           # Page Object classes (BasePage, LoginPage, InventoryPage)
src/utils/           # Shared helpers
tests/               # Spec files and test data (tests/data/users.json)
AGENTS.md            # Rules for AI agents (mirrored in .github/copilot-instructions.md)
```

## AI Agent Workflow

1. **Planner** (`playwright-test-planner`) — Explores the app and writes numbered test plans to `specs/*.md`.
2. **Generator** (`playwright-test-generator`) — Executes plans via MCP and generates `.spec.ts` files under `tests/`.
3. **Healer** (`playwright-test-healer`) — Debugs and fixes failing tests.

## Current Tests

- `tests/seed.spec.ts` — Login page baseline (`@smoke`)
- `tests/auth/standard-login.spec.ts` — Scenario 1.1: Standard login (`@smoke`, `@critical`)
- Scenarios `1.2–1.5` planned in `specs/saucedemo-login.md`

## Quick Start

```bash
npm ci
npx playwright install --with-deps chromium
npx playwright test
npx playwright show-report
```

Filter by tag with `npx playwright test --grep @smoke` or run headed with `--headed`.
