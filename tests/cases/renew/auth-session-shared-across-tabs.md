---
id: auth-session-shared-across-tabs
title: 'Signing in once keeps the user signed in on another tab of the same browser'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
  - 'Demo account practice@testyard.dev / SecretPass1! is available (published on the login page)'
steps:
  - action: 'Open "/practice/auth" and log in as "practice@testyard.dev" / "SecretPass1!"'
    expected: 'The profile card shows the email "practice@testyard.dev"'
  - action: 'Open "/practice/notes" in a second tab of the same browser'
    expected: 'The "New note" form is visible and the "You need to be logged in" gate is not shown'
tags:
  - regression
  - auth
  - session
  - web
target: web
priority: p1
---
