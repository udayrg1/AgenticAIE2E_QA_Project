# Project_B – SauceDemo Checkout QA (SCRUM-101)

End-to-end QA workflow for the e-commerce checkout flow of https://www.saucedemo.com, driven by AI agents and MCP servers: user story → test plan → exploratory testing → Playwright automation → healing → report → Git commit.

## Project structure

```text
Project_B/
├── QAEnd2EndPromptFile.md          # 7-step workflow prompts
├── user-stories/
│   └── SCRUM-101-ecommerce-checkout.md
├── specs/
│   └── saucedemo-checkout-test-plan.md   # 24 scenarios, 7 suites
├── tests/
│   ├── seed.spec.ts
│   └── saucedemo-checkout/         # automated suites + helpers.ts
├── test-results/
│   ├── SCRUM-101-checkout-test-report.md # execution report & defects log
│   └── screenshots/                # manual-testing evidence
├── .github/agents/                 # planner, generator, healer agent definitions
├── .vscode/mcp.json                # MCP server configuration
└── playwright.config.ts
```

## Prerequisites

- Node.js 18+
- Install dependencies and browsers:

```powershell
npm install
npx playwright install
```

## Running the tests

```powershell
# All suites, all browsers (Chromium, Firefox, WebKit)
npx playwright test tests/saucedemo-checkout

# Single browser
npx playwright test tests/saucedemo-checkout --project=chromium

# Single file
npx playwright test tests/saucedemo-checkout/order-overview.spec.ts

# Open the HTML report
npx playwright show-report
```

The base URL (`https://www.saucedemo.com`) is set in `playwright.config.ts`. Raw run artifacts go to `test-artifacts/` (git-ignored) so the committed `test-results/` folder is preserved.

Test credentials: `standard_user` / `secret_sauce`.

## Test suites

| File | Area | Tests |
|---|---|---|
| `cart-review.spec.ts` | AC1 – cart review | 4 |
| `checkout-information.spec.ts` | AC2 – information form & mandatory fields | 6 |
| `order-overview.spec.ts` | AC3 – overview, tax & totals | 4 |
| `order-completion.spec.ts` | AC4 – confirmation, cart cleared | 3 |
| `error-handling.spec.ts` | AC5 – validation | 3 |
| `navigation-access.spec.ts` | Login required, happy path | 5 |
| `ui-responsiveness.spec.ts` | Mobile viewport, form labels | 2 |

Locators use the stable `data-test` attributes. `helpers.ts` holds shared flows (`login`, `goToCheckoutInfo`, `goToOverview`, `submitInfo`, …).

## Latest results

- **72 passed, 0 failed, 9 skipped** (81 runs across 3 browsers; stable over 4 consecutive runs).
- The 9 skipped runs are 3 tests marked `test.fixme` because they expose genuine application defects.

| Bug | Severity | Summary |
|---|---|---|
| BUG-001 | High | Checkout allowed with an empty cart |
| BUG-002 | Medium | Special characters accepted in checkout fields |
| BUG-003 | Medium | Whitespace-only values pass mandatory-field validation |
| BUG-004 | Low | Cancel on overview goes to products (Chromium/Firefox) vs cart (WebKit) |

Full details: [`test-results/SCRUM-101-checkout-test-report.md`](./test-results/SCRUM-101-checkout-test-report.md).

## Security note

`.vscode/mcp.json` must not contain real tokens in committed files. Use a placeholder such as `<YOUR_GITHUB_TOKEN>` or an environment variable.
