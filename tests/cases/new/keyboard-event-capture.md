---
id: keyboard-event-capture
title: 'Key presses are reported with their code and modifiers'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/mouse"'
    expected: 'The key output reads "No key pressed yet"'
  - action: 'Focus the field with placeholder "Focus here and press any key" and press Shift+A'
    expected: 'The output shows key "A", code "KeyA" and shift true'
  - action: 'Press Enter'
    expected: 'The output shows key "Enter" and shift false'
tags:
  - regression
  - keyboard
  - web
target: web
priority: p2
---
