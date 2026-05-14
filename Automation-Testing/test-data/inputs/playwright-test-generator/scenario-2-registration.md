# Scenario 2: User Registration and Validation

## Description
Testing a user registration form with various field types (text, email, password, checkbox) and verifying error handling for empty fields.

## Target URL
https://demo.automationtesting.in/Register.html (Example placeholder)

## Test Steps
1. Navigate to the Registration page.
2. Leave the "First Name" and "Last Name" fields empty.
3. Enter an invalid email format (e.g., "test@com").
4. Click the "Submit" button.
5. Verify that error messages are displayed for the First Name and Last Name fields.
6. Verify that an email validation error is shown.
7. Fill in the First Name as "John", Last Name as "Doe", and Email as "john.doe@example.com".
8. Select "Male" for Gender.
9. Select "Cricket" for Hobbies.
10. Verify that the Submit button is enabled.

## Acceptance Criteria
- Use robust role-based locators (`getByRole`).
- Handle negative test cases (assertions for error messages).
