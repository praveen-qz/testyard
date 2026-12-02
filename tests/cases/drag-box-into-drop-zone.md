---
id: drag-box-into-drop-zone
title: 'Dragging the box into the drop zone marks it as dropped'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/dragdrop"'
    expected: 'The "Drag me" box is outside the drop zone, which reads "Drop here"'
  - action: 'Drag the "Drag me" box onto the drop zone'
    expected: 'The drop zone contains the "Drag me" box and the text "Dropped!", and no longer reads "Drop here"'
tags:
  - regression
  - dragdrop
  - web
target: web
priority: p2
---
