---
id: slider-volume-keyboard
title: 'Volume label follows the slider when moved with the arrow keys'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/sliders"'
    expected: 'The volume label reads "30"'
  - action: 'Focus the volume slider and press ArrowRight once'
    expected: 'The volume label reads "31"'
  - action: 'Press ArrowRight 39 more times'
    expected: 'The slider value and the volume label are both "70"'
tags:
  - regression
  - sliders
  - keyboard
  - web
target: web
priority: p2
---
