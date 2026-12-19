---
id: shop-quantity-cannot-go-below-one
title: 'Cart quantity cannot drop below one'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Add an item to the cart'
    expected: 'Quantity is 1'
  - action: 'Try to decrease the quantity'
    expected: 'It stays at 1 and the item remains in the cart'
tags:
  - regression
  - shop
  - boundary
  - web
target: web
priority: p2
---
