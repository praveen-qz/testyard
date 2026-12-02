---
id: iframe-simple-and-nested
title: 'Controls inside simple and nested iframes respond'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
steps:
  - action: 'Open "/practice/frames"'
    expected: 'The frames titled "Editor frame" and "Parent frame" are visible'
  - action: 'In "Editor frame", type "hello frame" in the input and click "Say"'
    expected: 'The text inside the frame reads "Clicked: hello frame"'
  - action: 'In "Parent frame", switch to the nested "Inner frame"'
    expected: 'The heading "Level 2 frame" is visible'
  - action: 'Click "Click deep" in the nested frame'
    expected: 'The button label changes to "Deep click ✔"'
tags:
  - regression
  - frames
  - web
target: web
priority: p1
---
