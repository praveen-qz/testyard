---
id: slider-price-handles-do-not-cross
title: 'Price range handles cannot cross each other'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/sliders"'
    expected: 'The price range reads "$200 – $800"'
  - action: 'Focus "Minimum price" and press End'
    expected: 'The price range reads "$1000 – $1000"'
  - action: 'Focus "Maximum price" and press Home'
    expected: 'The price range reads "$0 – $0"'
tags:
  - regression
  - sliders
  - boundary
  - web
target: web
priority: p2
---
