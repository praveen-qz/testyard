---
id: auth-login-email-not-case-sensitive
title: 'Login accepts the email in a different letter case'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Register a new account using an email with capital letters (e.g. Jane.Doe@Example.com)'
    expected: 'The account is created'
  - action: 'Log in with the same email in lower case and the correct password'
    expected: 'The user is logged in and the profile is shown'
tags:
  - regression
  - auth
  - web
target: web
priority: p2
---
