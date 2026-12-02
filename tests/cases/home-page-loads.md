---
id: home-page-loads
title: 'Home page loads with its heading, navigation and API status'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open the home page "/"'
    expected: 'The page title is "Free QA Practice Website for Test Automation | TestYard" and the heading "Free QA practice website for test automation" is visible'
  - action: 'Look at the API status pill in the top bar'
    expected: 'The pill reads "API online"'
  - action: 'Click "Text inputs & forms" in the sidebar navigation'
    expected: 'The URL path is "/practice/inputs" and the heading "Text inputs & forms" is visible'
tags:
  - smoke
  - home
  - web
target: web
priority: p0
---
