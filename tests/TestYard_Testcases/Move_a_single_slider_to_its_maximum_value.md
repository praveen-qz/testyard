# Test Case: TC_21

## Test Case Information

| Field | Details |
|---|---|
| Test Case ID | TC_21 |
| Scenario ID | SC_21 |
| Test Case Description | Move a single slider to its maximum value |
| Test Type | Boundary |
| Test Condition | Verify the application behavior when the user attempts to: move a single slider to its maximum value |
| Severity | Medium |
| Preconditions | Open the Sliders & Ranges page. |
| Test Data | Configured slider maximum (X) and the previous valid step (X - step). |

## Test Steps

| Step No. | Action | Expected Result |
|---|---|---|
| 1 | Move the slider to its maximum value (X). | The slider should allow the configured maximum value. |
| 2 | Move the slider one permitted step below the maximum (X - step) and verify both values. | The slider should report X and X - step accurately without exceeding X. |

## Expected Result

The slider should accept its maximum value and the previous permitted value. Values above the maximum must not be selectable.

## Execution Results

- **Actual Result:** Not Executed
- **Execution Status:** Not Executed

---
