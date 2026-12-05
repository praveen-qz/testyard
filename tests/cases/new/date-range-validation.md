---
id: date-range-validation
title: 'Date range rejects an end date before the start date'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/datepickers"'
    expected: 'The range message reads "Pick a start and end date"'
  - action: 'Pick day 15 as the start date and day 10 of the same month as the end date'
    expected: 'The message reads "End date must be on or after the start date"'
  - action: 'Pick day 15 as the end date'
    expected: 'The message starts with "Range OK:" and shows the same date at both ends'
  - action: 'Pick day 20 as the end date'
    expected: 'The message starts with "Range OK:" and runs from day 15 to day 20'
tags:
  - regression
  - datepickers
  - validation
  - web
target: web
priority: p1
---
