---
id: shop-order-confirmation-empties-cart
title: 'A placed order shows the charged total and empties the cart'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
  - 'Catalog prices: Wireless Mouse $24.50, USB-C Hub $39.00; shipping under $75 is $5.99'
steps:
  - action: 'Open "/practice/shop" and add "Wireless Mouse" and "USB-C Hub" to the cart'
    expected: 'Subtotal "$63.50", shipping "$5.99", total "$69.49"'
  - action: 'Click "Checkout", fill name "Test User", email "buyer@example.com", address "1 Test Street" and click "Place order"'
    expected: 'The "Order confirmed" dialog shows a numeric order number and "Total charged: $69.49"'
  - action: 'Click "Done"'
    expected: 'The dialog closes and the cart reads "Your cart is empty."'
tags:
  - smoke
  - shop
  - checkout
  - web
target: web
priority: p0
---
