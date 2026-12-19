---
id: flights-back-to-results-keeps-list
title: 'Going back from passenger details returns to the same flight list'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Search Singapore (SIN) to New York (JFK) 30 days ahead for 1 passenger'
    expected: 'Five flights are listed'
  - action: 'Select the first flight, then click "← Back"'
    expected: 'Step "2. Choose flight" is current and five flights are listed again'
tags:
  - regression
  - flights
  - navigation
  - web
target: web
priority: p2
---
