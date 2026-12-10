# Test Case: TC_05

## Test Case Information

| Field | Details |
|---|---|
| Test Case ID | TC_05 |
| Scenario ID | SC_05 |
| Test Case Description | Validate values at and immediately below the maximum permitted age |
| Test Type | Boundary |
| Test Condition | Verify the application behavior when the user attempts to: validate the maximum permitted age boundary |
| Severity | High |

## Test Steps

| Step No. | Action | Expected Result |
|---|---|---|
| 1 | Enter otherwise valid details and test age values 98, 99 and 100 in separate attempts. | Values below and at the configured maximum should be accepted; the value above it should be rejected. |
| 2 | Submit the form for each age value and record the validation response. | For an assumed maximum of 99, ages 98 and 99 should be accepted and age 100 should be rejected. |

## Expected Result

For an assumed maximum of 99, ages 98 and 99 should be accepted, while age 100 should be rejected. Confirm the actual maximum configured by the application before execution.

## Execution Results

- **Actual Result:** Not Executed
- **Execution Status:** Not Executed

---
