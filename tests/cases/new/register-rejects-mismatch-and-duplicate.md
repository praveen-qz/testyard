---
id: register-rejects-mismatch-and-duplicate
title: 'Registration rejects mismatched passwords and a duplicate email'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/auth" and click the "Register" tab'
    expected: 'The registration form is visible'
  - action: 'Fill Full name "Nora Novak", a unique Email, Password "Passw0rd!" and Confirm password "Different1!", then click "Create account"'
    expected: 'The error "Passwords do not match" is visible'
  - action: 'Change Confirm password to "Passw0rd!" and click "Create account"'
    expected: 'The success message "Account created — you can now log in." is visible'
  - action: 'Submit the same details again'
    expected: 'The error "An account with this email already exists" is visible'
tags:
  - regression
  - auth
  - validation
  - web
target: web
priority: p1
---
