---
id: checkbox-select-all-states
title: 'Select all checkbox reflects full, partial and empty selection'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/choices"'
    expected: 'The Checkboxes section reads "0 of 4 selected"'
  - action: 'Tick "Select all"'
    expected: 'Pizza, Pasta, Salad and Soup are all checked and the count reads "4 of 4 selected"'
  - action: 'Untick "Pasta"'
    expected: 'The count reads "3 of 4 selected" and "Select all" is in the indeterminate state'
  - action: 'Tick "Pasta" again'
    expected: 'The count reads "4 of 4 selected" and "Select all" is checked and not indeterminate'
  - action: 'Untick "Select all"'
    expected: 'All four items are unchecked and the count reads "0 of 4 selected"'
tags:
  - regression
  - choices
  - web
target: web
priority: p2
---
