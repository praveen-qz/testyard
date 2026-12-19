---
id: notes-filter-by-category
title: 'Category filter shows only the notes in that category'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/notes", click "Quick login (demo account)" and add "Pay rent" (Home), "Sprint review" (Work) and "Team lunch" (Work)'
    expected: 'Counters read All (3), Home (1), Work (2)'
  - action: 'Click the "Work (2)" filter'
    expected: 'Only "Sprint review" and "Team lunch" are listed'
  - action: 'Click the "All (3)" filter'
    expected: 'All three notes are listed again'
tags:
  - regression
  - notes
  - web
target: web
priority: p1
---
