---
id: notes-edit-cancel-keeps-title
title: 'Cancelling an edit leaves the note unchanged'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Sign in to the notes app and create a note'
    expected: 'The note is listed'
  - action: 'Edit it, change the title, then cancel'
    expected: 'The original title is kept'
tags:
  - regression
  - notes
  - web
target: web
priority: p2
---
