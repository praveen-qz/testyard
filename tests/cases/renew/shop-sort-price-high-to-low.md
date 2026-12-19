---
id: shop-sort-price-high-to-low
title: 'Products can be sorted from highest to lowest price'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open the shop'
    expected: 'Products are listed'
  - action: 'Sort by price, high to low'
    expected: 'The most expensive product comes first and prices go down the list'
tags:
  - regression
  - shop
  - search
  - web
target: web
priority: p2
---
