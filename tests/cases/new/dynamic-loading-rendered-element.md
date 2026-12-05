---
id: dynamic-loading-rendered-element
title: 'Heading is added to the page only after loading finishes'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/dynamic-loading"'
    expected: 'The second example has no "Hello World!" heading in the DOM'
  - action: 'Click "Start" in the second example'
    expected: 'A spinner is shown'
  - action: 'Wait for loading to finish'
    expected: 'The spinner is hidden and the "Hello World!" heading is visible'
tags:
  - regression
  - dynamic
  - waits
  - web
target: web
priority: p1
---
