# GitHub Copilot Instructions

When working in this repository, please refer to the specialized skills defined in the `skills/` folder under the `.github` agent directory.

## Key Skills

### Playwright Test Generator
Refer to `.github/skills/playwright-test-generator/SKILL.md` for rules on:
- Selector hierarchy (prioritizing `data-test`).
- Web-first assertions.
- Avoiding `waitForTimeout`.
- Handling strict mode violations.

The main goal of this project is for the agent to read the `SKILL.md` file as the authoritative instruction set for generation.

## General Rules
- Maintain consistency with existing tests in `demos/`.
- Ensure all new test scripts are placed in the appropriate directory or as directed by the user.
