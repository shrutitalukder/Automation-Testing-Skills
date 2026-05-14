# Scenario 1: E-commerce Product Purchase

## Description
A standard flow for an e-commerce site where a user logs in, searches for a product, adds it to the cart, and verifies the cart count.

## Target URL
https://www.saucedemo.com/

## Test Steps
1. Navigate to the URL.
2. Login with username `standard_user` and password `secret_sauce`.
3. Add the "Sauce Labs Backpack" to the cart.
4. Add the "Sauce Labs Bike Light" to the cart.
5. Navigate to the shopping cart.
6. Verify that there are 2 items in the cart.
7. Click "Checkout".
8. Verify that you are on the "Checkout: Your Information" page.

## Acceptance Criteria
- Use `data-test` attributes for all locators.
- Assertions should check for visibility and correct text.
