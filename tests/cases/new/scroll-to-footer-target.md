---
id: scroll-to-footer-target
title: 'Button below the fold can be scrolled into view and clicked'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/scroll"'
    expected: 'The "Sticky menu" is visible'
  - action: 'Scroll the "Footer target" button into view'
    expected: 'The button is visible and the sticky menu stays visible'
  - action: 'Click "Footer target"'
    expected: 'The notification "You reached the footer" appears'
tags:
  - regression
  - scroll
  - web
target: web
priority: p3
---
