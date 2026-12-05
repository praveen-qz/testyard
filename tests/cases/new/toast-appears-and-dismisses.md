---
id: toast-appears-and-dismisses
title: 'Success toast appears and then dismisses itself'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/toasts"'
    expected: 'The "Show toast" button is visible'
  - action: 'Click "Show toast"'
    expected: 'The notification "Saved successfully" appears'
  - action: 'Wait without interacting'
    expected: 'The notification disappears on its own'
tags:
  - regression
  - notifications
  - web
target: web
priority: p2
---
