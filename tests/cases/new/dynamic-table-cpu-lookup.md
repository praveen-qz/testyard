---
id: dynamic-table-cpu-lookup
title: 'Chrome CPU is found by header name although columns and values change'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/table-dynamic"'
    expected: 'The table has the columns Name, CPU, Memory, Disk and Network in any order'
  - action: 'Read the CPU cell of the "Chrome" row using the CPU header position'
    expected: 'The value matches the "Chrome CPU:" label below the table'
  - action: 'Click "Refresh" and repeat the lookup several times'
    expected: 'The CPU cell and the label match after every refresh'
tags:
  - regression
  - tables
  - web
target: web
priority: p1
---
