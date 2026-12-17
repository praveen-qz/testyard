---
id: auth-register-enforces-field-lengths
title: 'Registration rejects a too-short name and password with field-level errors'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/auth" and click the "Register" tab'
    expected: 'The registration form is visible'
  - action: 'Fill Full name "Al", a unique Email, Password "abc" and Confirm password "abc", then click "Create account"'
    expected: 'The error shows "Validation failed", "name: name must be 3-100 characters" and "password: password must be 6-30 characters"'
  - action: 'Change Full name to "Ali Khan" and both passwords to "Passw0rd!", then click "Create account"'
    expected: 'The success message "Account created — you can now log in." is visible'
tags:
  - regression
  - auth
  - validation
  - web
target: web
priority: p1
---
