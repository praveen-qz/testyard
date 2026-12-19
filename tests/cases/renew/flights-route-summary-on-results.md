---
id: flights-route-summary-on-results
title: 'The results page summarises the searched route, date and passenger count'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Search Singapore (SIN) to New York (JFK) 30 days ahead for 4 passengers'
    expected: 'The summary reads "Singapore (SIN) → New York (JFK) · <departure date> · 4 passenger(s)"'
tags:
  - regression
  - flights
  - web
target: web
priority: p2
---
