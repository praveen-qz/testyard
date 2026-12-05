---
id: new-tab-opens-child-page
title: 'Link opens the child page in a new tab and leaves the parent in place'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/frames"'
    expected: 'The heading "iFrames & windows" is visible'
  - action: 'Click the "Open new tab" link'
    expected: 'A new tab at "/practice/window-child" shows the heading "I am the new window"'
  - action: 'Close the new tab'
    expected: 'The parent is still at "/practice/frames" with its heading visible'
tags:
  - regression
  - windows
  - web
target: web
priority: p1
---
