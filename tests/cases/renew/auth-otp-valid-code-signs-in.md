---
id: auth-otp-valid-code-signs-in
title: 'A valid one-time code signs the user in'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
  - 'Demo account practice@testyard.dev / SecretPass1! is available (published on the login page)'
steps:
  - action: 'Open "/practice/auth" and click the "One-time password" tab'
    expected: 'The OTP request form is visible'
  - action: 'Enter "practice@testyard.dev" and click "Send code"'
    expected: 'The practice-mode code is shown with "expires in 2 minutes, 3 tries"'
  - action: 'Enter the shown code and click "Verify"'
    expected: 'The profile card shows "Practice User" and "practice@testyard.dev"'
tags:
  - regression
  - auth
  - web
target: web
priority: p1
---
