---
name: playwright-test-executor
version: 1.0.0
description: Playwright Test Execution & Failure Explanation
author: AI CoE
tags: [playwright, testing, execution, triage]
---

# Skill: Playwright Test Execution & Failure Explanation

## Purpose
Execute Playwright tests, read test results and failure logs, explain failures in simple, human-readable language, and suggest likely fixes.

## Workflow (Execute-Analyze-Explain)

### 1. Execution
- **Trigger Tests**: Use MCP to run the Playwright test suites (e.g., `npx playwright test`).
- **Target Location**: Input scripts should be located in or referenced from `test-data/inputs/playwright-test-executor/`.
- **Outputs**: Test results, reports, and execution logs will be saved to `test-data/outputs/playwright-test-executor/`.

### 2. Analysis
- **Fetch Logs**: Use MCP to read the generated test logs, standard error, and Playwright HTML/JSON reports.
- **Differentiate Failure Types**:
  - *Locator Issue*: Element not found or strict mode violation.
  - *Wait Issue*: Timeout exceeded while waiting for element or condition.
  - *Assertion Mismatch*: Expected value does not match the actual value.
  - *Network/Environment Issue*: API failures, page crash, etc.

### 3. Explanation & Suggestion
- **Failure Summary**: Provide a clear, non-technical summary of what broke.
- **AI-Generated Explanation**: Explain the "why" behind the failure in human-readable language.
- **Suggested Fix**: Provide textual guidance on how to fix the issue (e.g., updating a locator, fixing test data, adjusting a wait state).

## 🛠️ Resources & Tools
- **MCP Configuration**: `scripts/mcp.json` - Use this to trigger execution and fetch results.
- **Input Datasets**: `test-data/inputs/playwright-test-executor/`
- **Execution Output**: `test-data/outputs/playwright-test-executor/`

## ⚠️ Gotchas
- **Timeouts**: Distinguish between an element that never appeared and an element that appeared too late.
- **Flaky Tests**: Consider if the failure is deterministic or flaky before suggesting a definitive fix.
