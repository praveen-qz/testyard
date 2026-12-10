# Test Case: TC_03

## Test Case Information

| Field | Details |
|---|---|
| Test Case ID | TC_03 |
| Scenario ID | SC_03 |
| Test Case Description | Validate the minimum permitted age boundary |
| Test Type | Boundary |
| Test Condition | Verify the application behavior when the user attempts to: validate the minimum permitted age boundary |
| Severity | High |
| Preconditions | Open the Text Inputs & Forms page. |
| Test Data | Use the configured minimum age (assumed 18 for this draft): 17, 18 and 19. |

## Test Steps

| Step No. | Action | Expected Result |
|---|---|---|
| 1 | Enter otherwise valid details and test age values 17, 18 and 19 in separate attempts. | Values below the configured minimum should be rejected; the minimum and the value immediately above it should be accepted. |
| 2 | Submit the form for each age value and record the validation response. | The boundary behavior should match the configured minimum; for an 18-year minimum, 17 is rejected while 18 and 19 are accepted. |

## Expected Result

For an assumed minimum of 18, age 17 should be rejected, while ages 18 and 19 should be accepted. Confirm the actual minimum configured by the application before execution.

## Execution Results

- **Actual Result:** Not Executed
- **Execution Status:** Not Executed

---
