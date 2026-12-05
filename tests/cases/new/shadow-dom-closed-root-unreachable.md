---
id: shadow-dom-closed-root-unreachable
title: 'A closed shadow root is not reachable from the page'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/shadow"'
    expected: 'The closed shadow host is visible'
  - action: 'Read the shadowRoot property of the closed host'
    expected: 'The value is null'
  - action: 'Search the page for the button with id "closed-btn"'
    expected: 'No matching element is found'
tags:
  - regression
  - shadow
  - web
target: web
priority: p3
---
