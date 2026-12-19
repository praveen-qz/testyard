---
id: notes-description-shown-on-card
title: 'A note shows its description'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Sign in to the notes app and create one note with a description and one without'
    expected: 'The first shows its description; the second shows a "no description" placeholder'
tags:
  - regression
  - notes
  - web
target: web
priority: p2
---
