---
id: login-wrong-password-rejected
title: 'Login with a wrong password shows an error and does not sign in'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
  - 'Demo account practice@testyard.dev exists'
steps:
  - action: 'Open "/practice/auth"'
    expected: 'The login form is visible'
  - action: 'Enter email "practice@testyard.dev" and password "WrongPass1!" and click "Log in"'
    expected: 'The error "Incorrect email address or password" is visible'
  - action: 'Reload the page'
    expected: 'The login form is still shown and no profile card is visible'
tags:
  - regression
  - auth
  - negative
  - web
target: web
priority: p0
---
