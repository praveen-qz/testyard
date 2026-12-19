---
id: notes-delete-updates-counters
title: 'Deleting a note removes it and updates the counts'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Sign in to the notes app and create two notes'
    expected: 'Both are listed and counted'
  - action: 'Delete one of them'
    expected: 'It disappears and the counts drop by one'
tags:
  - regression
  - notes
  - web
target: web
priority: p1
---
