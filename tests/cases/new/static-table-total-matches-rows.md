---
id: static-table-total-matches-rows
title: 'Footer total equals the sum of the book prices'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/table-static"'
    expected: 'The books table with columns BookName, Author, Subject and Price is visible'
  - action: 'Add up the Price column of all body rows'
    expected: 'The sum is 7100'
  - action: 'Read the footer total'
    expected: 'It reads "7100"'
tags:
  - regression
  - tables
  - web
target: web
priority: p1
---
