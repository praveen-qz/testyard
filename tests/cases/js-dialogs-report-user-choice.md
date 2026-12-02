---
id: js-dialogs-report-user-choice
title: 'Native alert, confirm and prompt results are shown on the page'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/dialogs"'
    expected: 'The text "Result: —" is visible'
  - action: 'Click "Alert" and accept the dialog'
    expected: 'The dialog message was "Hello from an alert" and the page reads "Result: alert closed"'
  - action: 'Click "Confirm" and dismiss the dialog'
    expected: 'The dialog message was "Do you confirm?" and the page reads "Result: Cancel"'
  - action: 'Click "Prompt", type "Asha" and accept the dialog'
    expected: 'The dialog message was "What is your name?" and the page reads "Result: Hello, Asha"'
tags:
  - regression
  - dialogs
  - web
target: web
priority: p1
---
