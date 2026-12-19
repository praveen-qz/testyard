---
id: shop-category-filter-electronics
title: 'Electronics filter lists only electronics on a single page'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/shop" and choose Category "Electronics"'
    expected: 'Six products are listed, each labelled "Electronics", and only page button "1" is shown'
tags:
  - regression
  - shop
  - search
  - web
target: web
priority: p2
---
