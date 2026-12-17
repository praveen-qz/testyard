---
id: notes-title-length-boundary
title: 'Note title accepts 4 characters and rejects 3'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/notes" and click "Quick login (demo account)"'
    expected: 'The "New note" form is visible'
  - action: 'Add a note titled "Abc"'
    expected: 'The error "title: title must be 4-100 characters" is shown and no note is added'
  - action: 'Add a note titled "Abcd"'
    expected: 'The note "Abcd" is listed and counters read All (1)'
tags:
  - regression
  - notes
  - boundary
  - web
target: web
priority: p2
---
