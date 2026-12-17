---
id: auth-otp-lockout-then-fresh-code
title: 'Third wrong one-time code locks the code and a fresh code signs the user in'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
  - 'Demo account practice@testyard.dev / SecretPass1! is available (published on the login page)'
steps:
  - action: 'Open "/practice/auth" and click the "One-time password" tab'
    expected: 'The OTP request form is visible'
  - action: 'Enter email "practice@testyard.dev" and click "Send code"'
    expected: 'A 6-digit code is shown in practice mode'
  - action: 'Enter "000000" and click "Verify" three times'
    expected: 'The messages read "Wrong OTP (2 attempt(s) left)", "Wrong OTP (1 attempt(s) left)" and "Wrong OTP (0 attempt(s) left)"'
  - action: 'Enter the correct code shown on the page and click "Verify"'
    expected: 'The message reads "Too many attempts. Request a new OTP" and the user is not signed in'
  - action: 'Click "Send code" again, enter the new code and click "Verify"'
    expected: 'The profile card shows the email "practice@testyard.dev"'
tags:
  - regression
  - auth
  - security
  - web
target: web
priority: p0
---
