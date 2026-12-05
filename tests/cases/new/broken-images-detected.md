---
id: broken-images-detected
title: 'Broken images are detected and named'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/links"'
    expected: 'The message reads "Click “Detect broken images”"'
  - action: 'Click "Detect broken images"'
    expected: 'The message reads "Broken images: 2 (broken one, broken two)"'
tags:
  - regression
  - links
  - web
target: web
priority: p2
---
