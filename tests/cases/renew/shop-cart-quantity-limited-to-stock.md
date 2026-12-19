---
id: shop-cart-quantity-limited-to-stock
title: 'Cart quantity cannot exceed the stock available'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open the shop and add a product with low stock (e.g. Mechanical Keyboard) to the cart'
    expected: 'The item is in the cart'
  - action: 'Keep increasing its quantity past the number shown as in stock'
    expected: 'The quantity stops at the available stock, or a clear message says no more are available'
tags:
  - regression
  - shop
  - inventory
  - web
target: web
priority: p2
---
