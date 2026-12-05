---
id: static-table-subject-lookup
title: 'Books can be looked up by subject and name'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/table-static"'
    expected: 'The books table has six body rows'
  - action: 'Count the rows whose Subject is "JavaScript"'
    expected: 'There are three rows'
  - action: 'Read the Author and Price of "Master In Selenium"'
    expected: 'The author is "Mukesh" and the price is "3000"'
tags:
  - regression
  - tables
  - web
target: web
priority: p2
---
