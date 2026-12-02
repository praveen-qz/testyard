---
id: form-valid-submit-shows-data
title: 'Submitting valid form data shows a success banner and the submitted data'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/inputs"'
    expected: 'The heading "Text inputs & forms" is visible'
  - action: 'Fill First name "Asha", Last name "Verma", Email "asha@example.com", Phone "9876543210", Password "Passw0rd!" and Age "30"'
    expected: 'Each field holds the entered value and the password is masked'
  - action: 'Choose gender "Female", tick hobby "Reading" and select country "Canada"'
    expected: '"Female" and "Reading" are checked and "Canada" is selected'
  - action: 'Click "Submit"'
    expected: 'The banner "Thanks! Your form was submitted successfully." is visible'
  - action: 'Read the "Submitted data" block'
    expected: 'It is JSON with firstName "Asha", email "asha@example.com", phone "9876543210", age "30", gender "female", country "Canada" and hobbies ["reading"], and the password appears only as 9 bullet characters'
tags:
  - smoke
  - forms
  - web
target: web
priority: p0
---
