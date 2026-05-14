# AI-Assisted Automation Testing Skills (Playwright)

This package contains two modular skills designed to be used by AI coding agents (Antigravity, Copilot, Cline, etc.) to accelerate automation testing using Playwright.

# Project Testing: AI-Assisted Quality Engineering

This repository contains specialized **AI Skills** for automated testing, pre-configured for different AI agents.

## 📁 Repository Structure

```text
.
├── .agents/            # Antigravity-specific AI instructions & skills
├── .github/            # GitHub Copilot (custom instructions & skills)
├── .roo/               # Rooh (instructions & skills)
├── test-data/          # Consolidated testing data
│   ├── inputs/         # Manual test cases, datasets, and scripts to analyze
│   ├── outputs/        # Agent-generated scripts, reports, and logs
│   └── references/     # Project presentations and guides
├── node_modules/       # Dependencies
└── playwright.config.ts # Playwright configuration
```

## 🤖 Agent Integration

The project is structured to support three primary agents:
1. **Antigravity**: Uses instructions in `.agents/` and loads `.agents/skills/playwright-test-generator/SKILL.md`.
2. **GitHub Copilot**: Uses instructions in `.github/` and loads `.github/skills/playwright-test-generator/SKILL.md`.
3. **Rooh**: Uses instructions in `.roo/` and loads `.roo/skills/playwright-test-generator/SKILL.md`.

Each agent folder contains its own `skills/` directory, but the main project goal is the same: let the agent read the `SKILL.md` file as the authoritative instruction source.

## 🚀 Workflow

### 1. Identify Input
Find a test scenario or manual steps in `test-data/inputs/playwright-test-generator/`.

### 2. Generate Test
Instruct your agent to follow the `SKILL.md` logic. The agent will:
- Plan the test script.
- Generate a `.spec.ts` file.
- Save the result to `test-data/outputs/playwright-test-generator/`.


## Testing & Validation
To test these skills across different agents (Rooh, Cline, Copilot), we have provided:
- **[datasets/](file:///c:/Users/ai-coe-pocs-shruti/Desktop/skills/datasets/)**: 4 varied scenarios (E-commerce, Registration, Dashboard, Broken Flow).

## Testing Evidence Scenarios
1. **Scenario 1 - Login**: Successful login flow on SauceDemo.
2. **Scenario 2 - E-commerce**: Search and cart operations on SauceDemo.
3. **Scenario 3 - Forms**: Form submission on The Internet Herokuapp.

## Prerequisites
- Playwright (`@playwright/test`)
- Node.js (for execution)
- Run `npm install` and `npx playwright install` to setup the environment.
