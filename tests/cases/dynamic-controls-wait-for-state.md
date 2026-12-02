---
id: dynamic-controls-wait-for-state
title: 'Checkbox removal and input enabling complete after a delay'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/dynamic-controls"'
    expected: 'The checkbox is visible and the text input is disabled'
  - action: 'Click "Remove" and wait up to 10 seconds for the status message'
    expected: 'The text "It''s gone!" is visible, the checkbox is no longer in the page and the button reads "Add"'
  - action: 'Click "Enable" and wait up to 10 seconds for the status message'
    expected: 'The text "It''s enabled!" is visible and the text input is enabled'
  - action: 'Type "ready" in the text input'
    expected: 'The text input contains "ready"'
tags:
  - regression
  - dynamic
  - waits
  - web
target: web
priority: p1
---
