---
id: deep-dom-large-table-lookup
title: 'Cells and deeply nested text are found in a large DOM'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/deep-dom"'
    expected: 'The text "I am 40 levels deep" is present'
  - action: 'Count the cells of the large table'
    expected: 'There are 2500 cells'
  - action: 'Read the cell with id "cell-37-12"'
    expected: 'It reads "37.12"'
tags:
  - regression
  - locators
  - web
target: web
priority: p3
---
