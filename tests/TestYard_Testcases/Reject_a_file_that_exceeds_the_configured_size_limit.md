# Test Case: TC_25

## Test Case Information

| Field | Details |
|---|---|
| Test Case ID | TC_25 |
| Scenario ID | SC_25 |
| Test Case Description | Reject a file that exceeds the configured size limit |
| Test Type | Negative / Boundary |
| Test Condition | Verify the application behavior when the user attempts to: reject a file that exceeds the configured size limit |
| Severity | High |
| Preconditions | Open the File Upload & Download page. |
| Test Data | If the configured upload limit is N MB, prepare files of N-1 MB, exactly N MB, and N+1 MB. Use the actual displayed limit for N. |

## Test Steps

| Step No. | Action | Expected Result |
|---|---|---|
| 1 | Upload files just below the limit (N-1 MB), exactly at the limit (N MB), and just above the limit (N+1 MB) in separate attempts. | Files within the allowed limit should be accepted; a file above the limit should be rejected. |

## Expected Result

The application should accept files at or below the configured size limit and reject files above it with a clear size-validation message. Confirm the actual limit before execution.

## Execution Results

- **Actual Result:** Not Executed
- **Execution Status:** Not Executed

---
