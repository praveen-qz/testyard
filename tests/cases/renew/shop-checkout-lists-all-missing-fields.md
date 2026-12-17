---
id: shop-checkout-lists-all-missing-fields
title: 'Submitting an empty checkout lists every missing field'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/shop", add "Wireless Mouse" and click "Checkout"'
    expected: 'The Checkout dialog is open'
  - action: 'Click "Place order" without filling anything'
    expected: 'The dialog shows "Validation failed", "customer.name: name is required", "customer.email: valid email is required" and "customer.address: address must be at least 5 characters"'
tags:
  - regression
  - shop
  - validation
  - web
target: web
priority: p1
---
