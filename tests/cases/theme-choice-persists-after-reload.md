---
id: theme-choice-persists-after-reload
title: 'Dark mode stays on after a page reload'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
  - 'The browser prefers the light color scheme'
steps:
  - action: 'Open the home page "/"'
    expected: 'The page is shown in the light theme'
  - action: 'Click the "Toggle dark mode" button'
    expected: 'The page switches to the dark theme (the html element has data-theme="dark")'
  - action: 'Reload the page'
    expected: 'The page is still in the dark theme'
  - action: 'Click the "Toggle dark mode" button again'
    expected: 'The page switches to the light theme (the html element has data-theme="light")'
tags:
  - regression
  - theme
  - web
target: web
priority: p2
---
