---
id: form-empty-submit-shows-errors
title: 'Submitting the empty form shows every required-field error'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/inputs"'
    expected: 'The heading "Text inputs & forms" is visible and the form is empty'
  - action: 'Click "Submit" without filling in anything'
    expected: 'The banner "Please fix 7 errors and try again." is visible'
  - action: 'Read the message under each required field'
    expected: 'The messages are "First name must be at least 2 characters", "Enter a valid email address", "Phone must be exactly 10 digits", "Password must be at least 8 characters", "Age must be between 18 and 99", "Please choose a gender" and "Please select a country"'
  - action: 'Click "Reset"'
    expected: 'The banner and all field error messages are gone'
tags:
  - regression
  - forms
  - validation
  - negative
  - web
target: web
priority: p1
---
