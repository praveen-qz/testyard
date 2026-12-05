---
id: popup-window-closes-itself
title: 'Popup window can be closed with its own button'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/frames"'
    expected: 'The "Open popup" button is visible'
  - action: 'Click "Open popup"'
    expected: 'A popup shows "This is the child window content."'
  - action: 'Click "Close window" in the popup'
    expected: 'The popup closes and the parent page remains'
tags:
  - regression
  - windows
  - web
target: web
priority: p2
---
