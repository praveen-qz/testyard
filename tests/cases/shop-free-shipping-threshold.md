---
id: shop-free-shipping-threshold
title: 'Shipping becomes free once the cart subtotal passes $75'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
  - 'Wireless Mouse is in the catalog at $24.50'
steps:
  - action: 'Open "/practice/shop"'
    expected: 'The product list is visible and the cart reads "Your cart is empty."'
  - action: 'Click "Add to cart" on "Wireless Mouse"'
    expected: 'The cart shows quantity 1, subtotal "$24.50", shipping "$5.99" and total "$30.49"'
  - action: 'Click "Increase" in the cart twice'
    expected: 'The cart shows quantity 3, subtotal "$73.50", shipping "$5.99" and total "$79.49"'
  - action: 'Click "Increase" in the cart once more'
    expected: 'The cart shows quantity 4, subtotal "$98.00", shipping "FREE" and total "$98.00"'
  - action: 'Click "Remove" on the cart line'
    expected: 'The cart reads "Your cart is empty."'
tags:
  - regression
  - shop
  - boundary
  - web
target: web
priority: p1
---
