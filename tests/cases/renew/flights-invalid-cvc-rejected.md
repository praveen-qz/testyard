---
id: flights-invalid-cvc-rejected
title: 'Payment is refused when the CVC is too short'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Search for a flight, pick one and enter passenger details'
    expected: 'The payment step is shown'
  - action: 'Pay with a valid card number and expiry but a 1-digit CVC'
    expected: 'Payment is refused with a message about the CVC length, and no booking is confirmed'
tags:
  - regression
  - flights
  - payment
  - web
target: web
priority: p1
---
