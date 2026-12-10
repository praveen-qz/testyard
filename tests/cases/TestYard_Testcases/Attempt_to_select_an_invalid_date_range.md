# Test Case: TC_19

## Test Case Information

| Field | Details |
|---|---|
| Test Case ID | TC_19 |
| Scenario ID | SC_19 |
| Test Case Description | Attempt to select an invalid date range |
| Test Type | Negative |
| Test Condition | Verify the application behavior when the user attempts to: attempt to select an invalid date range |
| Severity | High |
| Preconditions | Open the Date Pickers page. |
| Test Data | Start date later than end date |

## Test Steps

| Step No. | Action | Expected Result |
|---|---|---|
| 1 | Set the start date later than the end date. | The application should respond to the action and display the relevant state for the next step. |
| 2 | Attempt to submit or apply the range. | The invalid date range should be rejected with a clear validation message. |

## Expected Result

The invalid date range should be rejected with a clear validation message.

## Execution Results

- **Actual Result:** Not Executed
- **Execution Status:** Not Executed

---
