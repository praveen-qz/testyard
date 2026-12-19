---
id: flights-past-departure-date-rejected
title: 'Flights cannot be booked for a departure date in the past'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open the flight booking wizard and search for a flight with a departure date in the past (e.g. last month)'
    expected: 'The search is refused with a message that the departure date cannot be in the past, and the search step stays open'
tags:
  - regression
  - flights
  - validation
  - web
target: web
priority: p1
---
