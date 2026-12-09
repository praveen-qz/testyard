# Test Case: TC_45

## Test Case Information

| Field | Details |
|---|---|
| Test Case ID | TC_45 |
| Scenario ID | SC_45 |
| Test Case Description | Prevent registration with an already registered email |
| Test Type | Negative |
| Test Condition | Verify the application behavior when the user attempts to: prevent registration with an already registered email |
| Severity | High |
| Preconditions | Open the Login, Register & OTP page. |
| Test Data | Use an email address that has already been registered. |

## Test Steps

| Step No. | Action | Expected Result |
|---|---|---|
| 1 | Enter an existing email and otherwise valid details. | The application should respond to the action and display the relevant state for the next step. |
| 2 | Submit registration. | The application should prevent duplicate registration and show an appropriate message. |

## Expected Result

The application should prevent duplicate registration and show an appropriate message.

## Execution Results

- **Actual Result:** Not Executed
- **Execution Status:** Not Executed

---
