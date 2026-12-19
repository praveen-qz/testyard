---
id: notes-edit-cancel-keeps-title
title: 'Cancelling the edit dialog keeps the original note title'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/notes", click "Quick login (demo account)" and add "Sprint review"'
    expected: 'The note is listed'
  - action: 'Click "Edit", change Title to "Sprint retro" and click "Cancel"'
    expected: 'The dialog closes and the note is still titled "Sprint review"'
tags:
  - regression
  - notes
  - web
target: web
priority: p2
---
