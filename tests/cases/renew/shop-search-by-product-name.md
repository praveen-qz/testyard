---
id: shop-search-by-product-name
title: 'Searching by name finds matching products'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open the shop and search for a word in a product name (e.g. "code")'
    expected: 'Only products with that word in their name are listed'
tags:
  - regression
  - shop
  - search
  - web
target: web
priority: p1
---
