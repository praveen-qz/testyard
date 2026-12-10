# Test Case: TC_54

## Test Case Information

| Field | Details |
|---|---|
| Test Case ID | TC_54 |
| Scenario ID | SC_54 |
| Test Case Description | Verify free shipping at the threshold amount |
| Test Type | Boundary |
| Test Condition | Verify the application behavior when the user attempts to: verify free shipping at the threshold amount |
| Severity | High |
| Preconditions | Open the E-commerce Shop page. |
| Test Data | If the free-shipping threshold is $75, test cart totals of $74.99, $75.00 and $75.01. Confirm the actual threshold and currency in the application. |

## Test Steps

| Step No. | Action | Expected Result |
|---|---|---|
| 1 | Set the cart subtotal to $74.99, $75.00 and $75.01 in separate attempts. | The subtotal should match each target value before shipping is evaluated. |
| 2 | Review the shipping charge for each subtotal. | Below the threshold, standard shipping should apply; at and above the threshold, free shipping should apply if that is the configured rule. |

## Execution Results

- **Actual Result:** Not Executed
- **Execution Status:** Not Executed

---
