---
id: flaky-api-failure-rate-extremes
title: 'Flaky API always passes at 0% failure rate and always fails at 100%'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/flaky"'
    expected: 'The statistics read "Passed 0 · Failed 0"'
  - action: 'Set the failure rate slider to 0 and click "Call flaky API"'
    expected: 'A success alert is shown and the statistics read "Passed 1 · Failed 0"'
  - action: 'Set the failure rate slider to 100 and click "Call flaky API"'
    expected: 'A failure alert is shown and the statistics read "Passed 1 · Failed 1"'
tags:
  - regression
  - flaky
  - api
  - web
target: web
priority: p2
---
