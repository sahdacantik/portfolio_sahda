---
title: AppVes
tagline: Enterprise investment management application
category: Frontend
context: Internship · Ongoing
featured: true
order: 1
summary: Contributing to the development of an enterprise web application by translating Figma designs into reusable UI components, CSS design tokens, and responsive interfaces using JSF and PrimeFaces.
role: 'Developer in a small team, focused mainly on frontend and features:'
roleItems:
  - Translating Figma designs into JSF/PrimeFaces pages on top of a shared design system of tokens and components.
  - Designing and refining desktop, tablet, and phone layouts based on feedback from users and the PM.
  - Building features end to end, from the screen to Java logic, queries, and database migrations when needed. Examples include the upload preview, automated Daily Report, help center, and onboarding tour.
  - Maintaining quality with unit tests, automated checks (SQL, bytecode, number formats), and automated screen sweeps per role.
  - Working through one branch and pull request per task, with PR descriptions and technical documentation.
stack: [JSF, PrimeFaces, Java, PostgreSQL]
stackGroups:
  - 'Backend: Java, JDBC (DAO), Quartz Scheduler'
  - 'Frontend: JSF and PrimeFaces with Facelets, a custom CSS design system, vanilla JavaScript, and jQuery'
  - 'Database: PostgreSQL, Oracle (legacy), and Flyway for schema migrations'
  - 'Reporting: JasperReports, Apache POI, OpenPDF'
  - 'Tooling: Maven, Git, GitHub, GitLab CI, Docker, Figma, and Puppeteer for automated screen tests'
visual: components
features:
  - 'Transactions and approvals: input for four instrument types, bulk upload from Excel with a preview that flags invalid cells, maker–checker approval, settlement, and reopening transactions.'
  - 'Dashboard: portfolio overview, performance, profit and loss with bond buy/sell suggestions and year-end projections, plus investment value and returns by date.'
  - 'Daily and yearly operations: daily checklist, security prices (bonds, mutual fund NAV, stocks), exchange rates, annual budget plan (RKAP), snapshots, and year-end closing.'
  - 'Reports: a catalog by category, dataset-based reports that non-technical users can build themselves, PDF/Excel export, and a Daily Report generated from the finance team''s Excel template.'
  - 'Master data: securities, banks and accounts, counterparties, custodians, GL account mapping, and PSAK 109 (classification, EIR amortization, ECL, OCI).'
  - 'Administration: users and roles, access requests and reviews, audit log, versioned automation rules with approval, and system health.'
  - 'Onboarding and help: role-based greetings, an interactive tour, a getting-started checklist, "What''s new", a categorized help center, an alphabetical glossary, and PDF manuals.'
  - 'Phone and tablet: every page is responsive, with a bottom bar, tables that turn into cards, and swipeable tabs.'
outcome:
  - More than 318 commits merged into the main branch from October to December 2026.
  - Around 200 pages checked for six roles at phone and tablet sizes, until no overflowing pages or script errors remained.
  - Old-style pages still reachable from the new interface reduced from 52 to 0. 46 legacy reports moved to the new interface, and reports that already have a replacement are hidden automatically.
  - Interface language unified in Indonesian, including around 100 legacy menu names, without changing the database.
  - Previously manual processes now run automatically, including the Daily Report, daily report emails, and reminders. The screen shows whether each one is automatic or manual.
---

AppVes is an internal application for managing a reinsurance company's investments: time deposits, bonds, mutual funds, and stocks. It covers transaction input, multi-level approval (maker–checker), and settlement, through to journal entries, daily market prices, and around 200 reports.

The application is a long-running Java monolith. This project modernizes it without a full rewrite: the database is moving from Oracle to PostgreSQL, manual processes are being automated, and the entire interface is being updated to match the Figma design, including phone and tablet layouts.
