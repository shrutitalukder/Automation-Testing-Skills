# Scenario 5 - Intentional Negative Result

Status: Failed

Summary: The Playwright test failed because the error message did not match the expected text.

Failure: `expect(locator).toContainText('This text should not appear', { ignoreCase: true })`

Actual: `Error: First Name is required`

Notes: The checkout form was submitted without a first name, so the page displayed the required-field validation message instead of the expected text.