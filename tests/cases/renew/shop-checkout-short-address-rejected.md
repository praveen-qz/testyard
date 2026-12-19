---
id: shop-checkout-short-address-rejected
title: 'Checkout rejects an address shorter than five characters'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/shop", add "Wireless Mouse" and click "Checkout"'
    expected: 'The Checkout dialog is open'
  - action: 'Fill name "Test User", email "a@b.co", address "abc" and click "Place order"'
    expected: 'The dialog shows "Validation failed" and "customer.address: address must be at least 5 characters"'
tags:
  - regression
  - shop
  - validation
  - web
target: web
priority: p2
---
