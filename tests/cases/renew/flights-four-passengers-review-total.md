---
id: flights-four-passengers-review-total
title: 'Booking for four passengers charges four fares'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Search for a flight for 4 passengers'
    expected: 'Flights are listed'
  - action: 'Pick a flight'
    expected: 'A details form appears for each of the 4 passengers'
  - action: 'Fill in the passengers and continue'
    expected: 'The payment step shows a total of 4 × the fare'
tags:
  - regression
  - flights
  - booking
  - web
target: web
priority: p1
---
