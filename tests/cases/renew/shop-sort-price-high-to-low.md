---
id: shop-sort-price-high-to-low
title: 'Sorting by price high to low lists the most expensive products first'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/shop"'
    expected: 'Six products are listed in the featured order'
  - action: 'Choose Sort "Price: high → low"'
    expected: 'Six prices are listed in descending order, starting with "Noise-Cancelling Headphones" at "$199.00" and ending with "Continuous Delivery" at "$49.00"'
tags:
  - regression
  - shop
  - search
  - web
target: web
priority: p2
---
