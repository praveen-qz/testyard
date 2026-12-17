---
id: auth-password-reset-does-not-reveal-accounts
title: 'Password reset answers the same way for registered and unknown emails'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
  - 'Demo account practice@testyard.dev / SecretPass1! is available (published on the login page)'
steps:
  - action: 'Open "/practice/auth" and click the "Forgot password" tab'
    expected: 'The reset form with an Email field and "Send reset link" is visible'
  - action: 'Enter "practice@testyard.dev" and click "Send reset link"'
    expected: 'The message reads "If that email exists, a reset link has been sent"'
  - action: 'Enter a never-registered email such as "ghost.<timestamp>@example.com" and click "Send reset link"'
    expected: 'The exact same message "If that email exists, a reset link has been sent" is shown'
tags:
  - regression
  - auth
  - security
  - web
target: web
priority: p1
---
