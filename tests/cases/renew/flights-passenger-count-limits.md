---
id: flights-passenger-count-limits
title: 'Flight search accepts 1 to 4 passengers only'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/flights", choose Mumbai (BOM) to Dubai (DXB) and a departure 30 days ahead'
    expected: 'Step "1. Search" is current'
  - action: 'Set Passengers to 5 and click "Search flights"'
    expected: 'The error reads "Passengers must be between 1 and 4"'
  - action: 'Set Passengers to 0 and click "Search flights"'
    expected: 'The error reads "Passengers must be between 1 and 4"'
  - action: 'Set Passengers to 4 and click "Search flights"'
    expected: 'Step "2. Choose flight" is current'
tags:
  - regression
  - flights
  - boundary
  - web
target: web
priority: p1
---
