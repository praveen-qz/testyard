---
id: shop-category-filter-electronics
title: 'Filtering by category shows only that category'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open the shop and filter by Electronics'
    expected: 'Only electronics are listed, all on one page'
tags:
  - regression
  - shop
  - search
  - web
target: web
priority: p2
---
