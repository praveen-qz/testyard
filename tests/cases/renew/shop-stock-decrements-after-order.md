---
id: shop-stock-decrements-after-order
title: 'Placing an order reduces the product stock shown in the catalog'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
  - 'Mechanical Keyboard has 3 in stock in a fresh sandbox'
steps:
  - action: 'Open "/practice/shop"'
    expected: 'Mechanical Keyboard shows "3 in stock"'
  - action: 'Add one Mechanical Keyboard and place an order with valid details, then click "Done"'
    expected: 'The order is confirmed and the cart reads "Your cart is empty."'
  - action: 'Look at the Mechanical Keyboard card'
    expected: 'It shows "2 in stock"'
tags:
  - regression
  - shop
  - inventory
  - web
target: web
priority: p1
---
