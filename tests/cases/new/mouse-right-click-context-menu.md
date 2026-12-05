---
id: mouse-right-click-context-menu
title: 'Right click opens a context menu whose action is reported'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/mouse"'
    expected: 'The context area is visible and no menu is shown'
  - action: 'Right-click the context area'
    expected: 'A menu with "Rename", "Duplicate" and "Delete" is visible'
  - action: 'Click "Rename"'
    expected: 'The result reads "Action: Rename" and the menu closes'
tags:
  - regression
  - mouse
  - web
target: web
priority: p2
---
