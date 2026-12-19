---
id: flights-four-passengers-review-total
title: 'Booking the maximum of four passengers multiplies the fare by four'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/flights" and search Singapore (SIN) to New York (JFK) 30 days ahead for 4 passengers'
    expected: 'Step "2. Choose flight" lists five flights'
  - action: 'Select the first flight'
    expected: 'Four passenger forms are shown'
  - action: 'Fill all four passengers and click "Continue to payment"'
    expected: 'The review reads "4 × <fare> = <4 × fare>" and the pay button reads "Pay <4 × fare>"'
tags:
  - regression
  - flights
  - booking
  - web
target: web
priority: p1
---
