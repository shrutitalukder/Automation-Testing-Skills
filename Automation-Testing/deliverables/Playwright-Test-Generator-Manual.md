# Playwright Test Generator Manual

## Overview
This document is for a new tester or new user who has no prior knowledge of the repository or the code. It explains:
- What a skill is
- How the Playwright Test Generator skill works
- How to use the skill with GitHub Copilot
- How tests are generated and validated
- Where inputs and outputs are stored
- What is being delivered

## What is a Skill?
A **skill** is a guided instruction file that teaches an AI agent how to perform a specific task. In this repository, skills are used to help GitHub Copilot and other AI agents generate high-quality Playwright test scripts.

Skills define:
- the expected workflow
- rules for writing tests
- best practices for automation
- the output format and storage location

This repository includes a Playwright test generation skill stored at:
- `.github/skills/playwright-test-generator/SKILL.md`
- `.agents/skills/playwright-test-generator/SKILL.md`
- `.roo/skills/playwright-test-generator/SKILL.md`

## What Is Delivered
The repository delivers the following assets:
- `test-data/inputs/playwright-test-generator/`: scenario definitions and sample test prompts
- `test-data/outputs/playwright-test-generator/`: generated Playwright `.spec.ts` scripts
- `playwright-report/index.html`: execution reports for Playwright runs
- `test-results/`: raw test results and screenshots when tests are executed
- `.github/skills/playwright-test-generator/SKILL.md`: the GitHub Copilot instruction file used for generation
- `deliverables/Playwright-Test-Generator-Manual.md`: this user-facing manual

## How to Use This Skill
### 1. Open the Project
Open the repository in VS Code.

### 2. Understand the Skill File
Open `.github/skills/playwright-test-generator/SKILL.md` to see how the skill is defined. This skill contains:
- the purpose of the generator
- the workflow steps (plan, implement, validate)
- selector rules
- assertions and robustness rules

### 3. Review Scenario Inputs
The inputs are stored in `test-data/inputs/playwright-test-generator/`.

Typical files include:
- `scenario-1-ecommerce.md`
- `scenario-2-registration.md`
- `scenario-3-dashboard.md`
- `scenario-4-broken-flow.md`

Each scenario file typically contains:
- scenario description
- target URL
- test steps
- expected results

### 4. Generate a Test Script
To generate a test script, ask GitHub Copilot to read a scenario and create the corresponding Playwright test.

Example prompt:
- "Generate a Playwright test for `scenario-2-registration.md` using the Playwright Test Generator skill. Save the file to `test-data/outputs/playwright-test-generator/`."

The generated script should be saved in:
- `test-data/outputs/playwright-test-generator/`

### 5. Run the Generated Test
Run the generated Playwright test using the terminal:
- `npm install` (if not already installed)
- `npx playwright install`
- `npx playwright test test-data/outputs/playwright-test-generator/<file>.spec.ts`

### 6. Review Results
After test execution, review the Playwright HTML report:
- `playwright-report/index.html`

If a test fails, open the generated script and confirm the locator strategy, assertions, and flow.

## How We Are Testing It
The main testing approach is:
1. **Generate**: Use the skill to produce a Playwright test script from scenario input.
2. **Execute**: Run the generated `.spec.ts` file with Playwright.
3. **Review**: Confirm the test passes, review screenshots, and analyze logs.
4. **Refine**: Update the script or scenario if the generated test does not match the expected behavior.

### Validation Points
When validating the generated tests, confirm:
- the correct page is opened
- user actions are performed in the right sequence
- form fields and buttons are correctly selected
- assertions verify the expected outcome
- no fixed delays such as `waitForTimeout` are used
- error and validation scenarios are handled as expected

## Scenario Inputs and Output Results
### Scenario Inputs
Inputs are scenario or prompt files used to guide the AI generator.

Location:
- `test-data/inputs/playwright-test-generator/`

Outputs are generated automation scripts.

Location:
- `test-data/outputs/playwright-test-generator/`

### Example Input Files
- `scenario-1-ecommerce.md`: E-commerce purchase path
- `scenario-2-registration.md`: end-user registration flow
- `scenario-3-dashboard.md`: dashboard verification scenario
- `scenario-4-broken-flow.md`: error handling or negative path

### Example Output Files
- `scenario-1-ecommerce.spec.ts`
- `scenario-2-registration.spec.ts`
- `scenario-3-dashboard.spec.ts`
- `scenario-4-broken-flow.spec.ts`

## How to Use the Skill File (`SKILL.md`)
Open `.github/skills/playwright-test-generator/SKILL.md` and locate these sections:
- **Purpose**: what the skill is designed to do
- **Workflow**: the step-by-step process for test generation
- **Implementation Rules**: selector hierarchy, assertion strategy, and wait handling
- **Validation Checklist**: what the skill must verify before producing code

If you are using GitHub Copilot, the skill file is automatically referenced when the AI processes prompts related to Playwright test generation.

## Notes on Screenshots
This document can include screenshots at these points:
- opening the repository in VS Code
- reviewing the `.github/skills/playwright-test-generator/SKILL.md`
- locating input files in `test-data/inputs/playwright-test-generator/`
- locating output files in `test-data/outputs/playwright-test-generator/`
- running `npx playwright test`
- viewing `playwright-report/index.html`

### Recommended screenshot files
You can save screenshot images in:
- `deliverables/screenshots/`

Example filenames:
- `deliverables/screenshots/open-repo.png`
- `deliverables/screenshots/skill-file.png`
- `deliverables/screenshots/input-files.png`
- `deliverables/screenshots/output-files.png`
- `deliverables/screenshots/playwright-report.png`

## Quick Start
1. Open this repository in VS Code.
2. Read the skill file at `.github/skills/playwright-test-generator/SKILL.md`.
3. Open an input scenario from `test-data/inputs/playwright-test-generator/`.
4. Ask Copilot to generate the corresponding test script.
5. Run the generated file with `npx playwright test`.
6. Review the report at `playwright-report/index.html`.

## Contact / Support
If you need help with the skill or test generation, refer to the existing documentation in the repository or contact the team that created this project.
