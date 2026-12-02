---
id: nav-search-filters-pages
title: 'Sidebar search filters the list of practice pages'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open the home page "/"'
    expected: 'The sidebar navigation lists practice pages, including "Shadow DOM" and "Static table"'
  - action: 'Type "shadow dom" in the "Search pages" box'
    expected: '"Shadow DOM" is the only page link in the sidebar'
  - action: 'Replace the search text with "zzzz"'
    expected: 'The sidebar shows "No pages match." and no page links'
  - action: 'Clear the search box'
    expected: '"Shadow DOM" and "Static table" are both listed again'
tags:
  - regression
  - navigation
  - search
  - web
target: web
priority: p1
---
