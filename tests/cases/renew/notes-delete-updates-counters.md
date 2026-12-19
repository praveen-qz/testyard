---
id: notes-delete-updates-counters
title: 'Deleting one of several notes updates the list and the counters'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/notes", click "Quick login (demo account)" and add "Pay rent" (Home) and "Water plants" (Home)'
    expected: 'Counters read All (2), Home (2)'
  - action: 'Click "Delete" on "Pay rent"'
    expected: 'Only "Water plants" is listed and counters read All (1), Home (1)'
tags:
  - regression
  - notes
  - web
target: web
priority: p1
---
