# Scenario 3: Inventory Management Dashboard

## Description
A dashboard scenario where a user needs to filter items in a list/table and verify the results.

## Target URL
https://www.saucedemo.com/inventory.html (After login)

## Test Steps
1. Login to the application.
2. Locate the product sort dropdown.
3. Change the sort order to "Price (low to high)".
4. Verify that the first item in the list is the "Sauce Labs Onesie" ($7.99).
5. Verify that the last item in the list is the "Sauce Labs Fleece Jacket" ($49.99).
6. Click on the "Sauce Labs Bolt T-Shirt" title.
7. Verify the product description contains "get your testing superhero on".

## Acceptance Criteria
- Handle dropdown interactions.
- Use list/array assertions to verify order.
