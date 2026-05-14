# Scenario 4: Intentional Failure (For Executor Testing)

## Description
This scenario is designed to fail so that the **Playwright Test Execution & Failure Explanation** skill can be tested.

## Target URL
https://www.saucedemo.com/

## Test Steps
1. Navigate to SauceDemo.
2. Login with `standard_user` and `secret_sauce`.
3. Try to click a button with the text "Non-Existent Premium Member Login".
4. Verify that a "Welcome Premium Member" message is visible.

## Expected Failure
- The agent should fail to find the "Non-Existent Premium Member Login" button.
- The failure analyzer should explain that the button was not found and suggest that the selector might be incorrect or the feature is missing.
