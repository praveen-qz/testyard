---
id: shop-cart-persists-after-reload
title: 'Cart contents and quantities survive a page reload'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/shop", add "USB-C Hub" and set its quantity to 2, add "Wireless Mouse"'
    expected: 'The cart has two lines; subtotal "$102.50"'
  - action: 'Reload the page'
    expected: 'The cart still has USB-C Hub (qty 2) and Wireless Mouse (qty 1); subtotal "$102.50", shipping "FREE"'
tags:
  - regression
  - shop
  - cart
  - web
target: web
priority: p1
---
