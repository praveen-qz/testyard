---
id: hover-and-focus-tooltips
title: 'Tooltips appear on mouse hover and on keyboard focus'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/hover"'
    expected: 'The Save and Delete tooltips are fully transparent'
  - action: 'Hover over the Save button'
    expected: 'The tooltip "Saves your work" is shown'
  - action: 'Move keyboard focus to the Delete button'
    expected: 'The tooltip "This cannot be undone" is shown'
tags:
  - regression
  - hover
  - accessibility
  - web
target: web
priority: p2
---
