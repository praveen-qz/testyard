---
id: autocomplete-keyboard-selection
title: 'Autocomplete suggestion can be picked with the keyboard'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/dropdowns"'
    expected: 'The Autocomplete section reads "Chosen: none"'
  - action: 'Type "uni" in the autocomplete Country field'
    expected: 'Exactly two suggestions are shown, "United Kingdom" and "United States"'
  - action: 'Press ArrowDown twice'
    expected: 'The suggestion "United States" is highlighted (aria-selected is true)'
  - action: 'Press Enter'
    expected: 'The field contains "United States", the suggestions close and the text reads "Chosen: United States"'
tags:
  - regression
  - dropdowns
  - keyboard
  - web
target: web
priority: p1
---
