---
id: shop-checkout-short-address-rejected
title: 'Checkout does not accept an address that is too short'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Add an item and start checkout'
    expected: 'The checkout form is shown'
  - action: 'Enter a valid name and email with a very short address (e.g. "abc") and place the order'
    expected: 'The order is rejected with a message about the address length'
tags:
  - regression
  - shop
  - validation
  - web
target: web
priority: p2
---
