---
id: flights-route-summary-on-results
title: 'Flight results summarise the search'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Search for flights (e.g. Singapore to New York, 4 passengers)'
    expected: 'The results page shows the route, date and passenger count'
tags:
  - regression
  - flights
  - web
target: web
priority: p2
---
