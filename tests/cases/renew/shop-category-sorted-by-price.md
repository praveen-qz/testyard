---
id: shop-category-sorted-by-price
title: 'Books category sorted by price lists the cheapest book first'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/shop" and choose Category "Books"'
    expected: 'Six books are listed'
  - action: 'Choose Sort "Price: low → high"'
    expected: 'Prices are in ascending order, starting with "Lessons Learned in Software Testing" at "$27.50" and ending with "Continuous Delivery" at "$49.00"'
tags:
  - regression
  - shop
  - search
  - web
target: web
priority: p2
---
