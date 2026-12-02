---
id: file-upload-validates-and-uploads
title: 'File upload rejects a disallowed type and uploads a valid text file'
persona: default
preconditions:
  - 'TestYard is reachable at env: BASE_URL (https://testyard.onrender.com)'
  - 'A fresh browser context is used (empty localStorage, signed out)'
  - 'Small non-empty test files named notes.txt and tool.exe (under 1 MB each) are available; tool.exe can be any dummy content'
steps:
  - action: 'Open "/practice/files"'
    expected: 'The heading "File upload & download" is visible'
  - action: 'Set tool.exe on the file input (directly, because the picker filters by type)'
    expected: 'The error "tool.exe: type not allowed" is visible and no file is listed'
  - action: 'Set notes.txt on the file input'
    expected: '"Files ready to upload" is visible and notes.txt is listed'
  - action: 'Click "Upload to server"'
    expected: 'The message "Upload successful: 1 file uploaded" is visible, the uploaded list contains notes.txt and the response block starts with "HTTP 201"'
tags:
  - regression
  - files
  - upload
  - web
target: web
priority: p1
---
