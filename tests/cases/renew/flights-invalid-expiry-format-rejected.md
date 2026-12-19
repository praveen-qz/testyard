---
id: flights-invalid-expiry-format-rejected
title: 'Payment is refused when the expiry is not a real month'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Search for a flight, pick one and enter passenger details'
    expected: 'The payment step is shown'
  - action: 'Pay with a valid card number and CVC but an impossible expiry (e.g. 13/30)'
    expected: 'Payment is refused with a message about the expiry format, and no booking is confirmed'
tags:
  - regression
  - flights
  - validation
  - web
target: web
priority: p2
---
