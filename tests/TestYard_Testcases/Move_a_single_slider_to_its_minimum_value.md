# Test Case: TC_20

## Test Case Information

| Field | Details |
|---|---|
| Test Case ID | TC_20 |
| Scenario ID | SC_20 |
| Test Case Description | Move a single slider to its minimum value |
| Test Type | Boundary |
| Test Condition | Verify the application behavior when the user attempts to: move a single slider to its minimum value |
| Severity | Medium |
| Preconditions | Open the Sliders & Ranges page. |
| Test Data | Configured slider minimum (M) and the next valid step (M + step). |

## Test Steps

| Step No. | Action | Expected Result |
|---|---|---|
| 1 | Move the slider to its minimum value (M). | The slider should allow the configured minimum value. |
| 2 | Move the slider one permitted step above the minimum (M + step) and verify both values. | The slider should report M and M + step accurately without going below M. |

## Expected Result

The slider should accept its minimum value and the next permitted value above it. Values below the minimum must not be selectable.

## Execution Results

- **Actual Result:** Not Executed
- **Execution Status:** Not Executed

---
