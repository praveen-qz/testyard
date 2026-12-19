---
id: flights-expired-card-rejected
title: 'Payment is refused when the card has expired'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Search for a flight, pick one and enter passenger details'
    expected: 'The payment step is shown'
  - action: 'Pay with an otherwise valid card whose expiry date has passed (e.g. 01/20)'
    expected: 'Payment is refused with a message that the card has expired, and no booking is confirmed'
tags:
  - regression
  - flights
  - payment
  - web
target: web
priority: p0
---
