---
id: shop-cancel-checkout-keeps-cart
title: 'Cancelling checkout keeps the cart as it was'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Add an item and start checkout'
    expected: 'The checkout form is shown'
  - action: 'Cancel'
    expected: 'The form closes and the cart items and totals are unchanged'
tags:
  - regression
  - shop
  - checkout
  - web
target: web
priority: p2
---
