---
id: form-age-boundaries
title: 'Age field accepts 18 to 99 and rejects values just outside'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/inputs"'
    expected: 'The heading "Text inputs & forms" is visible'
  - action: 'Enter Age "17" and click "Submit"'
    expected: 'The Age error "Age must be between 18 and 99" is visible'
  - action: 'Replace Age with "18" and click "Submit"'
    expected: 'The Age field has no error message'
  - action: 'Replace Age with "100" and click "Submit"'
    expected: 'The Age error "Age must be between 18 and 99" is visible'
  - action: 'Replace Age with "99" and click "Submit"'
    expected: 'The Age field has no error message'
tags:
  - regression
  - forms
  - validation
  - boundary
  - web
target: web
priority: p1
---
