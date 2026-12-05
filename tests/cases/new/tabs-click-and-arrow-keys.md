---
id: tabs-click-and-arrow-keys
title: 'Tabs switch by click and by arrow keys, wrapping at the ends'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/tabs"'
    expected: 'The "Overview" tab is selected and its panel is the only one visible'
  - action: 'Click the "Specs" tab'
    expected: '"Specs" is selected and its content is shown'
  - action: 'Press ArrowRight'
    expected: '"Reviews" is focused and selected'
  - action: 'Press ArrowRight again'
    expected: 'The selection wraps to "Overview"'
  - action: 'Press ArrowLeft'
    expected: 'The selection wraps back to "Reviews"'
tags:
  - regression
  - tabs
  - keyboard
  - web
target: web
priority: p2
---
