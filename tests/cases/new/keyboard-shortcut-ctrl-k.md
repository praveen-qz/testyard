---
id: keyboard-shortcut-ctrl-k
title: 'Ctrl+K inside the key field triggers the shortcut notification'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/mouse"'
    expected: 'The key capture field is visible'
  - action: 'Focus the key capture field and press Ctrl+K'
    expected: 'The notification "Shortcut Ctrl/Cmd+K triggered" appears'
tags:
  - regression
  - keyboard
  - web
target: web
priority: p2
---
