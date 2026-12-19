---
id: shop-order-confirmation-empties-cart
title: 'Placing an order confirms it and clears the cart'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Add a couple of products to the cart'
    expected: 'The cart shows the items with a subtotal, shipping and total'
  - action: 'Check out with valid customer details'
    expected: 'The order is confirmed with an order number, and the amount charged matches the cart total'
  - action: 'Close the confirmation'
    expected: 'The cart is empty'
tags:
  - smoke
  - shop
  - checkout
  - web
target: web
priority: p0
---
