---
id: notes-description-shown-on-card
title: 'A note shows its description, or \"No description\" when left empty'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/notes" and click "Quick login (demo account)"'
    expected: 'The "New note" form is visible'
  - action: 'Add "Pay rent" with description "Due on the 1st" and "Sprint review" with no description'
    expected: '"Pay rent" shows "Due on the 1st" and "Sprint review" shows "No description"'
tags:
  - regression
  - notes
  - web
target: web
priority: p2
---
