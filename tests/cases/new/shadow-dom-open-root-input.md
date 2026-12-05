---
id: shadow-dom-open-root-input
title: 'Input inside an open shadow root is echoed'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/shadow"'
    expected: 'The heading "Open shadow card" is visible'
  - action: 'Enter "hello open" in the field with placeholder "inside shadow root" on that card and click "Go"'
    expected: 'The card reads "Result: hello open"'
tags:
  - regression
  - shadow
  - web
target: web
priority: p2
---
