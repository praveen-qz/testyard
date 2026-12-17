---
id: notes-empty-title-rejected
title: 'Adding a note without a title shows a validation error'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/notes" and click "Quick login (demo account)"'
    expected: 'The "New note" form is visible'
  - action: 'Leave Title empty and click "Add note"'
    expected: 'The form shows "Validation failed" and "title: title must be 4-100 characters"; counters still read All (0)'
tags:
  - regression
  - notes
  - validation
  - web
target: web
priority: p1
---
