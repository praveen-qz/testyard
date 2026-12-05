---
id: svg-rect-toggles-fill
title: 'Clicking the SVG rectangle toggles its fill colour'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/svg"'
    expected: 'The rectangle fill attribute is "#9a6408"'
  - action: 'Click the rectangle'
    expected: 'The fill attribute is "#4338ca"'
  - action: 'Click the rectangle again'
    expected: 'The fill attribute is "#9a6408"'
tags:
  - regression
  - svg
  - web
target: web
priority: p3
---
