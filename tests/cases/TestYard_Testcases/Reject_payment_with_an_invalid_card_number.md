# Test Case: TC_59

## Test Case Information

| Field | Details |
|---|---|
| Test Case ID | TC_59 |
| Scenario ID | SC_59 |
| Test Case Description | Reject payment with an invalid card number |
| Test Type | Negative |
| Test Condition | Verify the application behavior when the user attempts to: reject payment with an invalid card number |
| Severity | Critical |
| Preconditions | Proceed to the payment step of the Flight Booking Wizard. |
| Test Data | Card number: 1111 1111 1111 1111 |

## Test Steps

| Step No. | Action | Expected Result |
|---|---|---|
| 1 | Enter an invalid card number and other required payment details. | The application should respond to the action and display the relevant state for the next step. |
| 2 | Submit payment. | Payment should be rejected and the user should see a clear validation message. |

## Expected Result

Payment should be rejected and the user should see a clear validation message.

## Execution Results

- **Actual Result:** Not Executed
- **Execution Status:** Not Executed

---
