---
id: notes-category-counters-and-search
title: 'Note counters per category update and search narrows the list'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/notes" and click "Quick login (demo account)"'
    expected: 'The "New note" form is visible and counters read All (0)'
  - action: 'Add notes "Pay rent" (Home), "Sprint review" (Work) and "Gym session" (Personal)'
    expected: 'Counters read All (3), Home (1), Work (1), Personal (1)'
  - action: 'Type "gym" in the search box'
    expected: 'Only the "Gym session" note is listed'
  - action: 'Type "zzz" in the search box'
    expected: 'The list reads "No notes to show." and the counters still read All (3)'
tags:
  - regression
  - notes
  - web
target: web
priority: p1
---
