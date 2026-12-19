---
id: auth-otp-unknown-email-rejected
title: 'Requesting a one-time code for an unknown email is refused'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/auth" and click the "One-time password" tab'
    expected: 'The OTP request form is visible'
  - action: 'Enter a never-registered email and click "Send code"'
    expected: 'The message "No account with this email" is shown and no code is displayed'
tags:
  - regression
  - auth
  - security
  - web
target: web
priority: p1
---
