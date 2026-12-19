---
id: auth-otp-unknown-email-rejected
title: 'A one-time code cannot be requested for an unregistered email'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Go to one-time password login'
    expected: 'The request form is shown'
  - action: 'Request a code for an email with no account'
    expected: 'An error says no account exists, and no code is issued'
tags:
  - regression
  - auth
  - security
  - web
target: web
priority: p1
---
