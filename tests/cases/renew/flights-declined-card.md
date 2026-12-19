---
id: flights-declined-card
title: 'A booking is not confirmed when the card is declined'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
  - 'Test cards starting with 4000 are always declined'
steps:
  - action: 'Search, pick a flight and enter passenger details'
    expected: 'The payment step is shown'
  - action: 'Pay with a declined test card'
    expected: 'Payment fails with a declined message and no booking is confirmed'
tags:
  - regression
  - flights
  - payment
  - web
target: web
priority: p0
---
