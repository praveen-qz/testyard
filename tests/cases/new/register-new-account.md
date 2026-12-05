---
id: register-new-account
title: 'A new user can register and then log in with the new account'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/auth" and click the "Register" tab'
    expected: 'The registration form is visible'
  - action: 'Fill Full name "Nora Novak", a unique Email, Password "Passw0rd!" and Confirm password "Passw0rd!", then click "Create account"'
    expected: 'The success message "Account created — you can now log in." is visible'
  - action: 'Click the "Login" tab, enter the new email and password "Passw0rd!" and click "Log in"'
    expected: 'The profile shows the name "Nora Novak" and the new email'
tags:
  - regression
  - auth
  - web
target: web
priority: p1
---
