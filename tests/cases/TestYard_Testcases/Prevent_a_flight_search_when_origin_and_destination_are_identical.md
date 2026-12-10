# Test Case: TC_57

## Test Case Information

| Field | Details |
|---|---|
| Test Case ID | TC_57 |
| Scenario ID | SC_57 |
| Test Case Description | Prevent a flight search when origin and destination are identical |
| Test Type | Negative |
| Test Condition | Verify the application behavior when the user attempts to: prevent a flight search when origin and destination are identical |
| Severity | High |
| Preconditions | Open the Flight Booking Wizard page. |
| Test Data | Origin and destination: same location |

## Test Steps

| Step No. | Action | Expected Result |
|---|---|---|
| 1 | Select the same location for origin and destination. | The application should respond to the action and display the relevant state for the next step. |
| 2 | Submit the flight search. | The search should be rejected with a validation message. |

## Execution Results

- **Actual Result:** Not Executed
- **Execution Status:** Not Executed

---
