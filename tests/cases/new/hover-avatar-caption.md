---
id: hover-avatar-caption
title: 'User caption is shown only while its avatar is hovered'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/hover"'
    expected: 'The caption of the second avatar is hidden'
  - action: 'Hover over the second avatar'
    expected: 'Its caption is visible and contains "name: Liam", and the first caption stays hidden'
  - action: 'Move the pointer to the page title'
    expected: 'The second caption is hidden again'
tags:
  - regression
  - hover
  - web
target: web
priority: p3
---
