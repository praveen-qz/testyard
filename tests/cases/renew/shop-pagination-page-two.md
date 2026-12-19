---
id: shop-pagination-page-two
title: 'User can move to the next page of products'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open the shop'
    expected: 'The first page of products is shown with page numbers'
  - action: 'Go to page 2'
    expected: 'Page 2 is highlighted and shows a different set of products (the books)'
tags:
  - regression
  - shop
  - pagination
  - web
target: web
priority: p2
---
