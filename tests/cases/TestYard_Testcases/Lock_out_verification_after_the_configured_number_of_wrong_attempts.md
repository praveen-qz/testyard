# Test Case: TC_51

## Test Case Information

| Field | Details |
|---|---|
| Test Case ID | TC_51 |
| Scenario ID | SC_51 |
| Test Case Description | Lock out verification after the configured number of wrong attempts |
| Test Type | Negative / Edge |
| Test Condition | Verify the application behavior when the user attempts to: lock out verification after the configured number of wrong attempts |
| Severity | Critical |
| Preconditions | Request an OTP on the Login, Register & OTP page. |
| Test Data | Enter an incorrect OTP three times. |

## Test Steps

| Step No. | Action | Expected Result |
|---|---|---|
| 1 | Submit an incorrect OTP for each permitted attempt. | The application should respond to the action and display the relevant state for the next step. |
| 2 | Observe the response after the third incorrect attempt. | The account or OTP verification flow should be locked after the third wrong attempt, as described by the page. |

## Expected Result

The account or OTP verification flow should be locked after the third wrong attempt, as described by the page.

## Execution Results

- **Actual Result:** Not Executed
- **Execution Status:** Not Executed

---
