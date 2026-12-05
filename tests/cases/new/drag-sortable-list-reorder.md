---
id: drag-sortable-list-reorder
title: 'Sortable list can be reordered by dragging'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/dragdrop"'
    expected: 'The order reads "Order: Alpha, Beta, Gamma, Delta"'
  - action: 'Drag "Gamma" onto the upper half of "Alpha" and drop it'
    expected: 'The order reads "Order: Gamma, Alpha, Beta, Delta"'
tags:
  - regression
  - dragdrop
  - web
target: web
priority: p2
---
