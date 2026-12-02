---
id: data-grid-filter-sort-paginate
title: 'Data grid filters by department, sorts by score and paginates'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/table-grid"'
    expected: '10 rows are visible and the summary reads "Showing 1–10 of 120 · 0 selected"'
  - action: 'Select "QA" in the Department filter'
    expected: 'Every visible row has department "QA" and the summary reads "Showing 1–10 of 25 · 0 selected"'
  - action: 'Click the "Score" column header twice'
    expected: 'The Score header has aria-sort "descending", the first row has score 94 and the visible scores never increase from row to row'
  - action: 'Select "All departments", set the page size to "25 / page" and click "Last"'
    expected: '20 rows are visible, the summary reads "Showing 101–120 of 120 · 0 selected" and the "Next" button is disabled'
tags:
  - regression
  - tables
  - web
target: web
priority: p1
---
