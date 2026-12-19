---
id: flights-round-trip-asks-for-return-date
title: 'Round trip search asks for a return date and books both legs'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open the flight booking wizard and choose Round trip'
    expected: 'A return date field is shown alongside the departure date'
  - action: 'Search with a departure and a later return date, pick a flight and continue to payment'
    expected: 'The results and review cover both the outbound and the return journey, and the total reflects a return fare'
tags:
  - regression
  - flights
  - booking
  - web
target: web
priority: p1
---
