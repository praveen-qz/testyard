---
id: shop-oversell-blocked
title: 'Checkout refuses to sell more units than are in stock'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
  - 'Mechanical Keyboard has 3 in stock in a fresh sandbox'
steps:
  - action: 'Open "/practice/shop", add "Mechanical Keyboard" and raise its quantity to 4'
    expected: 'The cart line shows quantity 4'
  - action: 'Click "Checkout", fill a valid name, email and address, and click "Place order"'
    expected: 'The checkout dialog stays open with the message "Not enough stock for Mechanical Keyboard" and no order is confirmed'
  - action: 'Close the dialog with "Cancel", lower the quantity to 3 and place the order again'
    expected: 'The "Order confirmed" dialog shows a numeric order number'
tags:
  - regression
  - shop
  - inventory
  - web
target: web
priority: p0
---
