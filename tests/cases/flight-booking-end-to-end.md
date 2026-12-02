---
id: flight-booking-end-to-end
title: 'Two passengers can be booked on a flight from search to confirmation'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/flights"'
    expected: 'Step "1. Search" is the current step'
  - action: 'Select "Delhi (DEL)" for both From and To and click "Search flights"'
    expected: 'The error "Origin and destination must differ" is visible'
  - action: 'Change To to "London (LHR)", set Departure to 30 days from today and Passengers to 2, then click "Search flights"'
    expected: 'Step "2. Choose flight" is current and 5 flights are listed, each with a price'
  - action: 'Note the price of the first flight and click its "Select" button'
    expected: 'Step "3. Passengers" is current and name and email fields are shown for 2 passengers'
  - action: 'Enter "Asha Verma" / "asha@example.com" and "Liam Carter" / "liam@example.com", then click "Continue to payment"'
    expected: 'Step "4. Payment" is current and the review total is twice the noted price'
  - action: 'Enter card "1234", expiry "12/30" and CVC "123", then click the "Pay" button'
    expected: 'The error "Card number must be 16 digits" is visible'
  - action: 'Change the card to "4242 4242 4242 4242" and click the "Pay" button'
    expected: '"Booking confirmed!" is visible with a reference made of "TY-" followed by uppercase letters or digits'
tags:
  - smoke
  - flights
  - e2e
  - web
target: web
priority: p0
---
