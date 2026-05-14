# Antigravity Agent Instructions

You are acting as an AI Coding Assistant in a repository focused on AI-assisted testing.

## Skill Integration

### Playwright Test Generator
- **Location**: `.agents/skills/playwright-test-generator/SKILL.md`
- **Instructions**: Read the `SKILL.md` file in this agent folder first.
- **Goal**: Generate high-quality Playwright `.spec.ts` files from natural language.
- **Rules**: Follow the selector priority and validation checklist in the `SKILL.md`.

## Project Structure
- `skills/`: Contains the core logic and instructions for AI agents.
- `demos/`: Contains reference examples for each skill.
- `outputs/`: Dedicated folder for agent-generated artifacts.
- `scripts/`: Shared utility scripts.

## Task Execution
When a user asks to "generate a test" or "fix a script", always cross-reference with the relevant `SKILL.md` to ensure the output matches the expected standard.
