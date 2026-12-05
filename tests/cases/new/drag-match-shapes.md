---
id: drag-match-shapes
title: 'Each shape can be matched only to its own hole'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/dragdrop"'
    expected: 'The match counter reads "Matched: 0 / 3"'
  - action: 'Drag the circle onto the square hole'
    expected: 'A "Wrong hole" notification appears and the counter stays "Matched: 0 / 3"'
  - action: 'Drag the circle, square and triangle onto their own holes'
    expected: 'The counter reads "Matched: 3 / 3" and an "All matched!" notification appears'
tags:
  - regression
  - dragdrop
  - web
target: web
priority: p2
---
