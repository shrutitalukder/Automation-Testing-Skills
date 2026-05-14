# Scenario 2 - Failing Scenario

- Result: Failed
- Failure count: 1
- Reason: The test tried to click `#non-existent-login-button`, but that element never appeared.
- Suggested fix: Replace the invalid locator with a real, stable selector and verify the page is loaded before clicking.
