---
id: notes-completed-state-persists-after-reload
title: 'A completed note stays completed after a reload'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/notes", click "Quick login (demo account)" and add notes "File taxes" and "Book dentist"'
    expected: 'Both notes are listed, neither is marked completed'
  - action: 'Tick "Completed" on "File taxes"'
    expected: 'The "File taxes" checkbox is checked'
  - action: 'Reload the page'
    expected: '"File taxes" is still checked and "Book dentist" is still unchecked'
tags:
  - regression
  - notes
  - web
target: web
priority: p1
---
