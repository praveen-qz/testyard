---
id: notes-description-edit-persists
title: 'An edited note description is kept after a reload'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Sign in to the notes app and create a note without a description'
    expected: 'The note shows that it has no description'
  - action: 'Edit the note, add a description and save'
    expected: 'The new description is shown on the note'
  - action: 'Reload the page'
    expected: 'The note still shows the new description'
tags:
  - regression
  - notes
  - web
target: web
priority: p2
---
