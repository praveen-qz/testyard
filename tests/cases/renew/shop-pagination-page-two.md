---
id: shop-pagination-page-two
title: 'Product page 2 shows the next six products'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/shop"'
    expected: 'Page buttons 1 to 4 are shown and page 1 lists "Mechanical Keyboard" first'
  - action: 'Click page "2"'
    expected: 'Page 2 is marked current and lists six books: "Clean Code", "The Pragmatic Programmer", "Testing JavaScript", "Working Effectively with Legacy Code", "Lessons Learned in Software Testing", "Continuous Delivery"'
tags:
  - regression
  - shop
  - pagination
  - web
target: web
priority: p2
---
