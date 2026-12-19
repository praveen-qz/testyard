---
id: shop-search-by-product-name
title: 'Product search matches words in the product name'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/shop" and type "code" in "Search products…"'
    expected: 'Exactly two products are listed: "Clean Code" and "Working Effectively with Legacy Code"'
tags:
  - regression
  - shop
  - search
  - web
target: web
priority: p1
---
