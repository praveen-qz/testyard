---
id: mouse-press-and-hold
title: 'Press and hold completes only after two seconds'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/mouse"'
    expected: 'The press and hold button is visible'
  - action: 'Press the mouse button on the hold button'
    expected: 'The status reads "Hold status: holding…"'
  - action: 'Release before two seconds'
    expected: 'The status reads "Hold status: released too early"'
  - action: 'Press again and keep holding for at least two seconds'
    expected: 'The status reads "Hold status: completed ✔"'
  - action: 'Release the mouse button'
    expected: 'The status still reads "Hold status: completed ✔"'
tags:
  - regression
  - mouse
  - web
target: web
priority: p2
---
