---
id: shop-quantity-cannot-go-below-one
title: 'Decreasing a cart line at quantity 1 keeps it at 1'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/shop" and add "Wireless Mouse" to the cart'
    expected: 'The cart line shows quantity 1'
  - action: 'Click "Decrease" on the cart line'
    expected: 'The line is still in the cart with quantity 1'
tags:
  - regression
  - shop
  - boundary
  - web
target: web
priority: p2
---
