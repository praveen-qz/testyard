---
id: notes-create-edit-delete
title: 'Signed-in user can create, edit and delete a note'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
  - 'The demo account has no notes yet (true for every fresh browser context, which gets its own data sandbox)'
steps:
  - action: 'Open "/practice/notes"'
    expected: 'The message "You need to be logged in to use the notes app." is visible'
  - action: 'Click "Quick login (demo account)"'
    expected: 'The "New note" form is visible and the list reads "No notes to show."'
  - action: 'Enter title "Buy milk", category "Home" and description "Two litres", then click "Add note"'
    expected: 'A note "Buy milk" is listed and the filters read "All (1)" and "Home (1)"'
  - action: 'Click "Edit" on the note, change the title to "Buy oat milk" and click "Save"'
    expected: 'The dialog closes and the note title reads "Buy oat milk"'
  - action: 'Click "Delete" on the note'
    expected: 'The note is gone, the list reads "No notes to show." and the filter reads "All (0)"'
tags:
  - regression
  - notes
  - crud
  - web
target: web
priority: p0
---
