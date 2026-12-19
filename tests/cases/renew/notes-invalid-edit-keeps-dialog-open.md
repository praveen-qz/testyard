---
id: notes-invalid-edit-keeps-dialog-open
title: 'An invalid edit keeps the dialog open and explains the problem'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Sign in to the notes app and create a note'
    expected: 'The note is listed'
  - action: 'Edit the note, change the title to something too short (e.g. 2 characters) and save'
    expected: 'The edit dialog stays open with the entered text and shows the title length rule, the same way the new note form does'
tags:
  - regression
  - notes
  - validation
  - web
target: web
priority: p2
---
