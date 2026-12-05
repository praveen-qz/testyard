---
id: slow-image-loads
title: 'Slow image shows a spinner and then loads'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/slow"'
    expected: 'The image state reads "Idle"'
  - action: 'Select a delay of "3 s" and click "Load image"'
    expected: 'The state reads "Loading…" and a spinner is shown'
  - action: 'Wait for the image'
    expected: 'The state reads "Loaded ✔", the image is visible and the spinner is gone'
tags:
  - regression
  - dynamic
  - waits
  - web
target: web
priority: p2
---
