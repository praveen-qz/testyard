---
id: flights-back-to-results-keeps-list
title: 'Going back from passenger details returns to the flight results'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Search for flights and select one'
    expected: 'The passenger step is shown'
  - action: 'Go back'
    expected: 'The same list of flights is shown again'
tags:
  - regression
  - flights
  - navigation
  - web
target: web
priority: p2
---
