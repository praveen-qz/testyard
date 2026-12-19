---
id: flights-declined-card
title: 'A card the issuer declines does not confirm the booking'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
  - 'Cards starting 4000 are always declined (stated on the payment step)'
steps:
  - action: 'Search Delhi (DEL) to London (LHR) 30 days ahead for 1 passenger, select the first flight and fill the passenger'
    expected: 'Step "4. Payment" is current'
  - action: 'Pay with card 4000 0000 0000 0002, expiry 12/30, CVC 123'
    expected: 'The error "Card declined by issuer" is shown and "Booking confirmed!" is not'
tags:
  - regression
  - flights
  - payment
  - web
target: web
priority: p0
---
