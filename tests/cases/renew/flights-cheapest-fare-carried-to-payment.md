---
id: flights-cheapest-fare-carried-to-payment
title: 'The cheapest fare is carried through to the payment total for two passengers'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/flights", search Mumbai (BOM) to Dubai (DXB) 30 days ahead for 2 passengers'
    expected: 'Step "2. Choose flight" lists flights with prices'
  - action: 'Select the cheapest flight'
    expected: 'Step "3. Passengers" shows two passenger forms'
  - action: 'Fill both passengers and click "Continue to payment"'
    expected: 'Step "4. Payment" shows a review total equal to 2 × the cheapest price'
  - action: 'Pay with 4242 4242 4242 4242, expiry 12/30, CVC 123'
    expected: '"Booking confirmed!" is shown with a reference matching TY-XXXXXX'
tags:
  - smoke
  - flights
  - booking
  - web
target: web
priority: p0
---
