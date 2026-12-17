---
id: auth-logout-locks-notes-app
title: 'After logging out the notes app asks the user to log in again'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
  - 'Demo account practice@testyard.dev / SecretPass1! is available (published on the login page)'
steps:
  - action: 'Open "/practice/auth" and log in as the demo user'
    expected: 'The profile card is visible'
  - action: 'Click "Log out"'
    expected: 'The login form is visible again'
  - action: 'Open "/practice/notes"'
    expected: 'The message "You need to be logged in to use the notes app." is shown and the "New note" form is not'
tags:
  - regression
  - auth
  - session
  - web
target: web
priority: p1
---
