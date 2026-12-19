---
id: notes-filter-by-category
title: 'Notes can be filtered by category'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Sign in to the notes app and create notes in different categories (e.g. one Home, two Work)'
    expected: 'The category counters match the notes'
  - action: 'Filter by Work'
    expected: 'Only Work notes are shown'
  - action: 'Switch back to All'
    expected: 'All notes are shown again'
tags:
  - regression
  - notes
  - web
target: web
priority: p1
---
