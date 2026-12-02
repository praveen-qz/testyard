---
id: shop-checkout-places-order
title: 'Checkout rejects an invalid email and then places the order'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
  - 'Wireless Mouse is in stock at $24.50'
steps:
  - action: 'Open "/practice/shop" and click "Add to cart" on "Wireless Mouse"'
    expected: 'The cart shows "Wireless Mouse" with total "$30.49"'
  - action: 'Click "Checkout"'
    expected: 'The "Checkout" dialog is visible'
  - action: 'Enter name "Test User", email "bad" and address "1 Test Street", then click "Place order"'
    expected: 'The dialog stays open and shows "Validation failed" and "customer.email: valid email is required"'
  - action: 'Change the email to "buyer@example.com" and click "Place order"'
    expected: 'The "Order confirmed" dialog shows a numeric order number and "Total charged: $30.49"'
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
