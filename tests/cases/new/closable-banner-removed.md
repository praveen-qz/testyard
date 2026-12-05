---
id: closable-banner-removed
title: 'Dismissed banner is removed from the page'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/toasts"'
    expected: 'The banner "This banner can be dismissed." is visible'
  - action: 'Click the "Dismiss" button'
    expected: 'The banner no longer exists in the DOM'
tags:
  - regression
  - notifications
  - web
target: web
priority: p3
---
