---
id: auth-login-empty-fields-validation
title: 'Submitting the login form empty reports the missing email'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/auth"'
    expected: 'The login form is visible'
  - action: 'Click "Log in" without filling anything'
    expected: 'The error shows "Validation failed" and "email: required" and no profile card is shown'
tags:
  - regression
  - auth
  - validation
  - web
target: web
priority: p2
---
