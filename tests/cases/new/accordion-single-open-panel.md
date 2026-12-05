---
id: accordion-single-open-panel
title: 'Opening an accordion panel collapses the one that was open'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/tabs"'
    expected: 'The "What is TestYard?" panel is expanded'
  - action: 'Click "Is it free?"'
    expected: 'It expands with "Yes, MIT licensed and free forever." and the first panel collapses'
  - action: 'Click "Is it free?" again'
    expected: 'That panel collapses'
tags:
  - regression
  - accordion
  - web
target: web
priority: p2
---
