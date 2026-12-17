---
id: auth-unknown-email-generic-error
title: 'Login with an unregistered email shows a generic error'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/auth"'
    expected: 'The login form is visible'
  - action: 'Enter a never-registered email and password "Whatever1!", click "Log in"'
    expected: 'The error reads "Incorrect email address or password" and no profile card is shown'
tags:
  - regression
  - auth
  - security
  - web
target: web
priority: p1
---
