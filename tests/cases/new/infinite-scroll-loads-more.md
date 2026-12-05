---
id: infinite-scroll-loads-more
title: 'Scrolling to the bottom of the list loads more items'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/scroll"'
    expected: 'The counter reads "Loaded: 20"'
  - action: 'Scroll the infinite list to the bottom'
    expected: 'The counter reads "Loaded: 30" and "Item 30" exists in the list'
tags:
  - regression
  - scroll
  - web
target: web
priority: p2
---
