---
id: login-and-logout
title: 'Demo user can log in, stay signed in after reload and log out'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
  - 'Demo account practice@testyard.dev / SecretPass1! is available (published on the login page)'
steps:
  - action: 'Open "/practice/auth"'
    expected: 'The "Login" tab is selected and the login form is visible'
  - action: 'Enter email "practice@testyard.dev" and password "SecretPass1!" and click "Log in"'
    expected: 'The profile card is visible and shows the email "practice@testyard.dev"'
  - action: 'Reload the page'
    expected: 'The profile card is still visible'
  - action: 'Click "Log out"'
    expected: 'The login form is visible again and the profile card is gone'
tags:
  - smoke
  - auth
  - web
target: web
priority: p0
---
