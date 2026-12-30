// Case-study narrative derived strictly from the existing portfolio copy,
// project READMEs and resume. No metrics, dates or claims are invented.
export const CASE_STUDIES = {
  edunity: {
    role: 'Lead Developer',
    problem:
      'Cambodian students needed a free, accessible space to find study partners, join study circles and learn together — without paywalls.',
    solution:
      'Edunity (ReanCircle) is a free study-circle and learning community with a React + TypeScript front end and a Spring Boot API, covering study partner discovery, circles, groups, private messaging and notifications.',
    responsibilities: [
      'Lead Developer of Edunity (ReanCircle)',
      'React 19 + TypeScript SPA with i18next EN/KH support, Zustand state and STOMP realtime messaging',
      'Spring Boot 3.4 / Java 21 API with JWT + refresh tokens, TOTP 2FA, Google/Facebook sign-in and OpenAPI docs',
      'Study partner discovery, circles, groups, private messaging, notifications and Cloudinary uploads',
    ],
    challenges: [
      'Adding real-time messaging over STOMP alongside JWT + refresh-token auth and TOTP 2FA',
      'Modelling circles, groups, study-partner discovery and notifications in a relational schema',
      'Supporting English and Khmer with i18next across the whole product',
    ],
    results: [
      'Deployed live at rean-circle-community.vercel.app',
      'Public source code on GitHub',
    ],
  },
  'bank-system': {
    role: 'Backend Developer',
    problem:
      'Core banking operations require an auditable, consistent ledger for customer accounts, deposits, withdrawals, transfers and teller transactions.',
    solution:
      'A Spring Boot core banking backend covering organisation setup, customer accounts, double-entry ledger accounting and teller transactions.',
    responsibilities: [
      'Java 21 + Spring Boot 4.1.2 with Spring Web MVC, Data JPA/Hibernate and Spring Security + JWT',
      'Deposits, withdrawals, transfers and reversals backed by a double-entry ledger and idempotency checks',
      'Domain-layered packages (controller → service → repository → entity → dto → mapper)',
    ],
    challenges: [
      'Keeping a double-entry ledger consistent across deposits, withdrawals, transfers and reversals',
      'Enforcing idempotency so repeated transaction requests are handled safely',
      'Supporting Oracle and PostgreSQL with Flyway migrations',
    ],
    results: [
      'Layered backend with documented authentication, transaction and ledger endpoints',
      'Source code available on GitHub',
    ],
  },
  homerental: {
    role: 'Full-Stack Developer',
    problem:
      'Renters need a trustworthy way to discover moderated homes, schedule viewings and apply — while landlords and admins manage listings and users.',
    solution:
      'A full-stack rental marketplace with tenant, landlord and admin workspaces, a Node.js + Express API and a PostgreSQL database managed with Prisma.',
    responsibilities: [
      'React 19 + Vite + Tailwind CSS v4 frontend with tenant, landlord and admin workspaces',
      'Node.js + Express API using JWT, bcrypt, Zod validation, Helmet and rate limiting',
      'PostgreSQL 18 + Prisma ORM with an AI assistant that searches live listings server-side',
    ],
    challenges: [
      'Designing distinct tenant, landlord and admin experiences over one shared API',
      'Grounding the AI assistant in server-side search so answers stay tied to live listings',
      'Applying validation, authentication and rate limiting consistently across the API',
    ],
    results: [
      'Full-stack monorepo with React SPA, Express API, Prisma schema and PostgreSQL',
      'Source code available on GitHub',
    ],
  },
  'fx-remittance': {
    role: 'Backend Developer',
    problem:
      'FX remittance processing needs a dependable ledger for wallets and transfers with safe, idempotent request handling.',
    solution:
      'A Java microservice repository for FX remittance processing with a dedicated Spring Boot ledger-service module and Docker Compose infrastructure.',
    responsibilities: [
      'Spring Boot ledger-service with Wallet, LedgerEntry and IdempotencyRecord entities',
      'Create-wallet and transfer request/response DTOs backed by PostgreSQL',
      'Flyway SQL migrations and Docker Compose setup with PostgreSQL init scripts',
    ],
    challenges: [
      'Modelling wallets, ledger entries and idempotency records together cleanly',
      'Evolving the schema with Flyway SQL migrations',
      'Providing reproducible local infrastructure with Docker Compose',
    ],
    results: [
      'Microservice repository with a dedicated ledger-service module',
      'Local PostgreSQL environment provisioned with Docker Compose',
    ],
  },
  'life-khmer': {
    role: 'Full-Stack Developer',
    problem:
      'LifeKhmer needed a mobile client backed by a dependable REST API for its content and user data.',
    solution:
      'A full-stack LifeKhmer app combining a Flutter mobile client with a Spring Boot REST API backed by PostgreSQL and Flyway migrations.',
    responsibilities: [
      'Flutter / Dart mobile client with feature-first architecture, routing and localisation',
      'Spring Boot 4.1.2 / Java 21 API on port 8090 with PostgreSQL and Flyway migrations V1–V11',
      'Documented JWT refresh/session behaviour, API integration map and implementation audits',
    ],
    challenges: [
      'Coordinating the Flutter client with the Spring Boot API session and JWT refresh flow',
      'Evolving the database across Flyway migrations V1–V11',
      'Keeping an API integration map and implementation audits up to date',
    ],
    results: [
      'Flutter mobile client and Spring Boot backend in one full-stack repository',
      'Source code available on GitHub',
    ],
  },
  'solar-system': {
    role: 'Frontend Developer',
    problem:
      'Learning about the solar system is more engaging when learners can explore real orbital periods and planetary data interactively.',
    solution:
      'An interactive 3D solar system explorer with real orbital periods, planet data, and learning, comparison and quiz modes built with Three.js, GSAP and Vite.',
    responsibilities: [
      'Three.js 3D scene with a custom texture-generation script and real Keplerian orbits',
      'Explore, compare, learn and quiz modes with live planetary data and ephemeris controls',
      'GSAP-powered motion, orbit paths and responsive astronomy UI',
    ],
    challenges: [
      'Rendering a performant 3D scene with real orbital periods and custom textures',
      'Combining four learning modes with live planetary data and ephemeris controls',
      'Keeping GSAP-driven motion smooth and responsive',
    ],
    results: [
      'Deployed live at solar-system-nine-omega.vercel.app',
      'Source code available on GitHub',
    ],
  },
  reiatsu: {
    role: 'Frontend Developer',
    problem:
      'Anime fans need a fast way to discover trending series, search thousands of titles and keep a personal watchlist.',
    solution:
      'A modern anime discovery platform to explore trending series, track top-rated anime, manage a watchlist and search thousands of titles via the Jikan API.',
    responsibilities: [
      'Live Jikan v4 REST API integration for trending, top-rated, search and genre filtering',
      'Personal watchlist and favorites with responsive anime catalogue and detail views',
      'Fast React + Tailwind CSS frontend',
    ],
    challenges: [
      'Integrating live Jikan v4 endpoints for lists, search, genres and character data',
      'Designing responsive catalogue and detail views around changing API data',
      'Persisting a personal watchlist and favorites cleanly',
    ],
    results: [
      'Deployed live at reiatsu-project.vercel.app',
      'Built with React, Tailwind CSS, the Jikan API and Vite',
    ],
  },
  'ecommerce-store': {
    role: 'Full-Stack Developer',
    problem:
      'An anime e-commerce storefront needs a secure backend for products, carts, orders, payments, refunds, returns, coupons, reviews and wishlists.',
    solution:
      'An anime e-commerce platform with a Spring Boot 4 / Java 21 backend and a React 19 + Tailwind CSS storefront.',
    responsibilities: [
      'Domain controllers for products, cart, orders, payments, refunds, returns, coupons, reviews and wishlists',
      'Spring Boot 4.1.2 with JPA, PostgreSQL + Flyway migrations, H2 dev profile and springdoc OpenAPI',
      'React 19 + Vite + Tailwind CSS v4 frontend using Axios and React Router',
    ],
    challenges: [
      'Modelling a broad commerce domain — catalogue, cart, orders, payments, refunds, coupons, reviews and wishlists',
      'Managing schema evolution with PostgreSQL + Flyway and a separate H2 development profile',
      'Documenting the API surface with springdoc OpenAPI',
    ],
    results: [
      'Full-stack repository pairing a Spring Boot API with a React 19 storefront',
      'Source code available on GitHub',
    ],
  },
  'course-enrollment': {
    role: 'Backend Developer',
    problem:
      'A course enrollment service needs a clean REST API for managing student records with validation and consistent error handling.',
    solution:
      'A Gradle-based Spring Boot student-service microservice exposing a REST API for student records, validation and centralised error handling.',
    responsibilities: [
      'REST endpoints under /api/students for list, get, create, update and delete',
      'DTO + mapper layer with global exception handling for duplicate emails and missing students',
      'Repository and service abstractions built with Spring Data JPA and Gradle',
    ],
    challenges: [
      'Layering DTOs, mappers, services and repositories cleanly',
      'Handling duplicate emails and missing students through centralised exception handling',
    ],
    results: [
      'Student-service microservice built with Spring Boot, Spring Data JPA and Gradle',
      'Source code available on GitHub',
    ],
  },
  submitcheck: {
    role: 'Developer',
    problem:
      'Students often submit assignments without a clear way to verify that a draft meets every lecturer requirement, and group work lacks shared task and presentation planning.',
    solution:
      'SubmitCheck is an open-source academic submission assistant that compares lecturer briefs (File A) against student drafts (File B), coordinates group tasks and plans presentations — with an explicit academic-integrity boundary.',
    responsibilities: [
      'JWT authentication with per-user authorization and per-IP rate limiting',
      'Secure multi-format upload and parsing (PDF, DOCX, PPTX, TXT, MP4 metadata) with deterministic requirement extraction and evidence-grounded comparison',
      'Group workspaces with Kanban board, equitable task distribution, rehearsal timer and auto-assigned presentation planner',
      'Citation & reference checker (APA 7 / MLA 9 / IEEE / Harvard), authorized similarity checker and document revision diff',
      'Multi-stage non-root Dockerfiles, ClamAV scanner adapter and Windows / macOS / Linux installers',
    ],
    challenges: [
      'Comparing requirements to evidence without fabricating certainty — using Met, Partially met, Not met, Needs manual review and Unable to determine',
      'Supporting many document formats securely, including DOCX/PPTX parsing and malware scanning',
      'Keeping academic integrity visible: similarity and AI-writing signals never claim grades or authorship certainty',
    ],
    results: [
      'Four documented implementation phases shipped in the repository',
      'Open-source on GitHub with one-line installers, native packages and Docker Compose',
    ],
  },
  inventory: {
    role: 'Backend Developer · Coursework',
    problem:
      'Product and inventory data needs structured storage and consistent REST endpoints instead of ad-hoc records.',
    solution:
      'A Spring Boot final project delivering backend functionality for product and inventory management, with REST endpoints, layered business logic and relational persistence.',
    responsibilities: [
      'Developed backend functionality for product and inventory management',
      'Designed REST endpoints and organized business logic into application layers',
      'Implemented database persistence and entity relationships using Spring Data JPA and Hibernate',
      'Collaborated with a teammate on the development of the inventory management system',
    ],
    challenges: [
      'Designing entity relationships and persistence with Spring Data JPA and Hibernate',
      'Separating REST, service and persistence concerns into clear layers',
    ],
    results: [
      'Spring Boot backend with REST endpoints and relational persistence',
      'Source code available on GitHub',
    ],
  },
}
