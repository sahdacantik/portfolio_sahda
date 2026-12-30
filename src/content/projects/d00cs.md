---
title: d00cs
tagline: Electronic document management system
category: Frontend
context: Indonesia Re
featured: true
order: 2
summary: Contributed to the development of a web-based document management system using Next.js and React. Implemented the User Guide page and contributed to application features, including pagination and Redis caching, to improve usability and data retrieval performance.
role: Frontend Developer & QA (System Integration Testing)
roleItems:
  - Built the user guide page, plus pagination and caching for the document list
  - Wrote Playwright end-to-end tests for the main flow, from draft to archive
  - Prepared SIT scenarios, took part in testing and retesting, and documented the results and evidence
  - Updating the technical documentation (ongoing)
stack: [Next.js, React, TypeScript, Playwright]
stackGroups:
  - 'Frontend: Next.js, React, TypeScript, Tailwind CSS, TanStack Query, Tiptap'
  - 'Backend: NestJS, Prisma, PostgreSQL, Redis, Kafka, MinIO'
  - 'Testing: Playwright, Vitest, Testing Library'
  - 'Infrastructure: Docker, Nginx'
visual: documents
features:
  - 'Document creation: templates, a text editor, and attachments'
  - 'Automatic numbering: per work unit and year'
  - 'Multi-level approval: a recorded approval flow for every document version'
  - 'QR verification: checks that a document is authentic'
  - 'Archive and folders: access controlled by permissions'
  - 'Dashboard and reports: inbox/outbox, cycle time, analytics, and export'
  - Audit trail and notifications
outcome:
  - 7 of my pull requests merged
  - More than 100 automated SIT tests available in Playwright
---

d00cs is an internal Indonesia Re web application for managing official documents and letters in a single flow: created from templates, numbered automatically, approved in stages, verified by QR code, and then archived.
