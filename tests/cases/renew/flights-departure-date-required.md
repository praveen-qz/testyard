---
id: flights-departure-date-required
title: 'Flight search requires a departure date'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Choose an origin and destination without a date, then search'
    expected: 'An error asks for a departure date and the search step stays open'
tags:
  - regression
  - flights
  - validation
  - web
target: web
priority: p1
---
