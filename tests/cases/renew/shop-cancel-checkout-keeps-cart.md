---
id: shop-cancel-checkout-keeps-cart
title: 'Cancelling checkout leaves the cart unchanged'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/shop", add "Wireless Mouse" and click "Checkout"'
    expected: 'The Checkout dialog is open'
  - action: 'Click "Cancel"'
    expected: 'The dialog closes and the cart still shows Wireless Mouse with subtotal "$24.50", shipping "$5.99", total "$30.49"'
tags:
  - regression
  - shop
  - checkout
  - web
target: web
priority: p2
---
