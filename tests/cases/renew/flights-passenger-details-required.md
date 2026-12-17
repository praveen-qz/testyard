---
id: flights-passenger-details-required
title: 'Payment step is blocked until every passenger has a name and valid email'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Search Delhi (DEL) to London (LHR) 30 days ahead for 1 passenger and select the first flight'
    expected: 'Step "3. Passengers" is current'
  - action: 'Click "Continue to payment" with empty fields'
    expected: 'The error reads "Enter a name and a valid email for every passenger"'
  - action: 'Fill name "Asha Verma" and email "asha-at-example", click "Continue to payment"'
    expected: 'The same error is shown and step 3 stays current'
  - action: 'Change the email to "asha@example.com" and click "Continue to payment"'
    expected: 'Step "4. Payment" is current'
tags:
  - regression
  - flights
  - validation
  - web
target: web
priority: p1
---
