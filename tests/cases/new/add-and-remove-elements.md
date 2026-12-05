---
id: add-and-remove-elements
title: 'Added elements can be deleted and the count follows'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/toasts"'
    expected: 'The count reads "Elements: 0"'
  - action: 'Click "Add element" five times'
    expected: 'Buttons "Delete 1" to "Delete 5" are shown and the count reads "Elements: 5"'
  - action: 'Click "Delete 2" and "Delete 4"'
    expected: 'Only "Delete 1", "Delete 3" and "Delete 5" remain and the count reads "Elements: 3"'
tags:
  - regression
  - notifications
  - web
target: web
priority: p2
---
