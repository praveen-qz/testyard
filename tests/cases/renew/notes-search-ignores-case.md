---
id: notes-search-ignores-case
title: 'Note search matches regardless of letter case'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Sign in to the notes app and create a note (e.g. \"Pay rent\")'
    expected: 'The note is listed'
  - action: 'Search for the same word in a different case (e.g. \"PAY\")'
    expected: 'The note is still found'
tags:
  - regression
  - notes
  - search
  - web
target: web
priority: p2
---
