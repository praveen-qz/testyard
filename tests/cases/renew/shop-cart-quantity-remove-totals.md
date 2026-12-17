---
id: shop-cart-quantity-remove-totals
title: 'Cart totals and shipping follow quantity changes and removals'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
  - 'Catalog prices: Wireless Mouse $24.50, USB-C Hub $39.00, Webcam 1080p $59.90'
steps:
  - action: 'Open "/practice/shop" and add "Wireless Mouse", "USB-C Hub" and "Webcam 1080p" to the cart'
    expected: 'Subtotal "$123.40", shipping "FREE", total "$123.40"'
  - action: 'Click "Increase" on "Wireless Mouse" once'
    expected: 'Wireless Mouse shows quantity 2; subtotal "$147.90", shipping "FREE", total "$147.90"'
  - action: 'Click "Remove" on "Webcam 1080p" and "USB-C Hub"'
    expected: 'Only Wireless Mouse (qty 2) remains; subtotal "$49.00", shipping "$5.99", total "$54.99"'
tags:
  - smoke
  - shop
  - cart
  - web
target: web
priority: p0
---
