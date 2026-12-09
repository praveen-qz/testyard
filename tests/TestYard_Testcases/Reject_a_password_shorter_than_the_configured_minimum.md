# Test Case: TC_46

## Test Case Information

| Field | Details |
|---|---|
| Test Case ID | TC_46 |
| Scenario ID | SC_46 |
| Test Case Description | Reject a password shorter than the configured minimum |
| Test Type | Negative / Boundary |
| Test Condition | Verify the application behavior when the user attempts to: reject a password shorter than the configured minimum |
| Severity | High |
| Preconditions | Open the Login, Register & OTP page. |
| Test Data | If the configured minimum password length is L characters, test L-1, L and L+1 characters. Use the actual displayed rule for L. |

## Test Steps

| Step No. | Action | Expected Result |
|---|---|---|
| 1 | Enter otherwise valid registration details and test password lengths L-1, L and L+1 in separate attempts. | A password shorter than the minimum should be rejected; values at and above the minimum should pass the length rule. |
| 2 | Submit registration for each password length and record the validation response. | The application should enforce the configured minimum length consistently. |

## Expected Result

The application should reject L-1 characters and accept L and L+1 characters for the password-length rule. Other password-complexity rules may also apply; confirm the configured policy before execution.

## Execution Results

- **Actual Result:** Not Executed
- **Execution Status:** Not Executed

---
