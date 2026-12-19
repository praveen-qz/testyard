---
id: auth-login-empty-fields-validation
title: 'The login form validates empty fields'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Go to login and submit without entering anything'
    expected: 'A validation error mentions the missing email and the user is not logged in'
tags:
  - regression
  - auth
  - validation
  - web
target: web
priority: p2
---
