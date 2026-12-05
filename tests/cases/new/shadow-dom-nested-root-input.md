---
id: shadow-dom-nested-root-input
title: 'Input inside a nested shadow root is echoed'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/shadow"'
    expected: 'The heading "Nested shadow card" is visible'
  - action: 'Enter "hello nested" in the field with placeholder "inside shadow root" on that card and click "Go"'
    expected: 'The card reads "Result: hello nested"'
tags:
  - regression
  - shadow
  - web
target: web
priority: p2
---
