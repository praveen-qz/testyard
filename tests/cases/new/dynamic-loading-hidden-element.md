---
id: dynamic-loading-hidden-element
title: 'Hidden heading becomes visible after loading finishes'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/dynamic-loading"'
    expected: 'The first example heading "Hello World!" exists but is hidden'
  - action: 'Click "Start" in the first example'
    expected: 'A spinner is shown'
  - action: 'Wait for loading to finish'
    expected: 'The spinner is hidden and "Hello World!" is visible'
tags:
  - regression
  - dynamic
  - waits
  - web
target: web
priority: p1
---
