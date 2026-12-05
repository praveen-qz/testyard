---
id: dynamic-ids-stable-locator
title: 'Button keeps working although its id is regenerated'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/dynamic-id"'
    expected: 'The "Dynamic button" and its current id are shown'
  - action: 'Click "Dynamic button"'
    expected: 'The counter reads "Clicks: 1"'
  - action: 'Click "Regenerate ids"'
    expected: 'The shown id changes'
  - action: 'Click "Dynamic button" again'
    expected: 'The counter reads "Clicks: 2"'
tags:
  - regression
  - locators
  - web
target: web
priority: p2
---
