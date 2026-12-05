---
id: mouse-double-click-copies-text
title: 'Double click copies Field 1 into Field 2'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/mouse"'
    expected: 'The "Double-click me" button is visible'
  - action: 'Enter "Copy me" in Field 1 and click "Double-click me" once'
    expected: 'Field 2 stays empty'
  - action: 'Double-click "Double-click me"'
    expected: 'Field 2 reads "Copy me"'
tags:
  - regression
  - mouse
  - web
target: web
priority: p2
---
