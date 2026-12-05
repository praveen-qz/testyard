---
id: svg-circles-report-clicks
title: 'Clicking an SVG circle reports its colour'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/svg"'
    expected: 'The result reads "Clicked: none"'
  - action: 'Click the red circle'
    expected: 'The result reads "Clicked: red circle"'
  - action: 'Click the green circle and then the blue circle'
    expected: 'The result reads "Clicked: blue circle"'
tags:
  - regression
  - svg
  - web
target: web
priority: p3
---
