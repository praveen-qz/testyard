---
id: bmi-category-boundaries
title: 'BMI calculator assigns the correct category at each limit'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/miniapps"'
    expected: 'The BMI calculator is visible'
  - action: 'Enter Height "100" and Weight "18.4", then click "Calculate"'
    expected: 'BMI "18.4" is shown as "Underweight"'
  - action: 'Change Weight to "18.5" and calculate, then to "24.9"'
    expected: 'Both results are "Normal"'
  - action: 'Change Weight to "25" and calculate, then to "29.9"'
    expected: 'Both results are "Overweight"'
  - action: 'Change Weight to "30" and calculate'
    expected: 'BMI "30.0" is shown as "Obese"'
tags:
  - regression
  - miniapps
  - boundary
  - web
target: web
priority: p1
---
