---
id: auth-otp-valid-code-signs-in
title: 'User can log in with a one-time code'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
  - 'The demo account is available (published on the login page)'
steps:
  - action: 'Go to one-time password login and request a code for the demo account'
    expected: 'A code is issued (shown on the page in practice mode)'
  - action: 'Enter the code and verify'
    expected: 'The user is logged in and the profile is shown'
tags:
  - regression
  - auth
  - web
target: web
priority: p1
---
