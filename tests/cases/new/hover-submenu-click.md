---
id: hover-submenu-click
title: 'Submenu opens on hover and its item can be clicked'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/hover"'
    expected: 'The "Laptops" submenu item is hidden'
  - action: 'Hover over the "Products" menu'
    expected: 'The "Laptops" item is visible'
  - action: 'Click "Laptops"'
    expected: 'The result reads "Clicked: Laptops"'
tags:
  - regression
  - hover
  - web
target: web
priority: p2
---
