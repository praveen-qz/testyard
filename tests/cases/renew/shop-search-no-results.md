---
id: shop-search-no-results
title: 'Searching for a product that does not exist shows an empty state'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/shop" and type "zzzz" in "Search products…"'
    expected: 'No product cards are shown and the message "No products found." is visible'
  - action: 'Clear the search box'
    expected: 'Product cards are listed again'
tags:
  - regression
  - shop
  - search
  - web
target: web
priority: p2
---
