---
id: flights-departure-date-required
title: 'Flight search requires a departure date'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/flights" and choose Mumbai (BOM) to Dubai (DXB) without a departure date'
    expected: 'Step "1. Search" is current'
  - action: 'Click "Search flights"'
    expected: 'The error reads "Choose a departure date" and step 1 stays current'
tags:
  - regression
  - flights
  - validation
  - web
target: web
priority: p1
---
