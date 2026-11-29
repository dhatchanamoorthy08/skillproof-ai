// Comprehensive Dynamic Role-Based Roadmap Service for SkillProof AI
// Supports Full Stack Developer (19 structured stages), Frontend, Backend, Java, Python, Data Analyst, AI Engineer, Cloud Engineer, UI/UX Designer

const Roadmap = require('../models/Roadmap');
const mongoose = require('mongoose');

// Canonical structured roadmaps
const CANONICAL_ROADMAPS = {
  'full-stack-developer': {
    title: 'Full Stack Developer',
    slug: 'full-stack-developer',
    category: 'Full Stack Engineering',
    estimatedDuration: '9-12 Months',
    description: 'Comprehensive 19-stage path covering programming foundations, modern frontend, robust backend, API architectures, databases, cloud, DevOps, AI integration, and core computer science.',
    requiredSkills: [
      'JavaScript', 'Python', 'Java', 'Object-Oriented Programming',
      'HTML5', 'CSS3', 'JavaScript ES6+', 'TypeScript',
      'React.js', 'Next.js',
      'Tailwind CSS', 'Bootstrap', 'Responsive Design',
      'Node.js', 'Express.js',
      'REST API', 'JSON', 'CRUD', 'API Integration',
      'PostgreSQL', 'MySQL', 'MongoDB',
      'Prisma', 'Mongoose',
      'JWT', 'OAuth 2.0', 'Session Authentication',
      'LLM APIs', 'OpenAI API', 'Gemini API',
      'Prompt Engineering', 'RAG', 'AI Chatbot', 'AI Agents',
      'Vector Database', 'Embeddings', 'Semantic Search', 'LangChain', 'LlamaIndex',
      'Git', 'GitHub',
      'Docker', 'CI/CD', 'GitHub Actions',
      'AWS', 'Azure', 'Google Cloud',
      'Jest', 'Postman', 'API Testing',
      'Vercel', 'Render', 'Cloud Deployment',
      'Data Structures', 'Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Networking',
      'GitHub Copilot', 'Cursor', 'ChatGPT'
    ],
    stages: [
      {
        stageNumber: 1,
        stage: 'STAGE 1: Programming Foundations',
        description: 'Master core programming fundamentals, variable scopes, control flow, functional programming, and object-oriented principles across modern enterprise languages.',
        targetSkills: ['JavaScript', 'Python', 'Java', 'Object-Oriented Programming'],
        technologies: ['JavaScript ES6+', 'Python 3.12', 'Java 21', 'JVM Runtime', 'OOP Architecture'],
        estimatedDuration: '3-4 Weeks',
        learningObjectives: [
          'Master control structures, data types, closures, and recursion across languages',
          'Implement core OOP pillars: Encapsulation, Inheritance, Polymorphism, Abstraction',
          'Write idiomatic, modular code with structured exception and error handling'
        ],
        studyMaterials: [
          { title: 'MDN JavaScript Language Overview & Prototypes', type: 'link', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
          { title: 'Official Python 3 OOP Tutorial', type: 'link', url: 'https://docs.python.org/3/tutorial/classes.html' },
          { title: 'Oracle Java OOP Concepts Guide', type: 'document', url: 'https://docs.oracle.com/javase/tutorial/java/concepts/' }
        ],
        freeCourses: [
          { title: 'CS50: Introduction to Computer Science', provider: 'Harvard University / edX', url: 'https://cs50.harvard.edu/', duration: '10 Weeks', hasCertificate: true },
          { title: 'Python for Everybody Specialization', provider: 'freeCodeCamp', url: 'https://www.freecodecamp.org/learn/scientific-computing-with-python/', duration: 'Self-paced', hasCertificate: true },
          { title: 'Java Programming Course for Beginners', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=A74TOX803D0', duration: '9.5 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Build polymorphic shape hierarchy and area calculators in Java & Python',
          'Implement a functional currying and debounce pipeline in Vanilla JavaScript',
          'Construct an in-memory banking ledger demonstrating encapsulation and custom exceptions'
        ],
        miniProjects: [
          { title: 'Multi-Language CLI Financial Ledger', description: 'Dual implementation in Python and Java tracking income, expenses, and monthly balance reports.' },
          { title: 'JavaScript Custom Event Emitter & State Machine', description: 'Zero-dependency event bus with subscribe, unsubscribe, and once mechanisms.' }
        ],
        assessment: 'Programming Foundations & OOP Architecture Skill Assessment',
        recommendedActions: [
          'Master OOP principles (Encapsulation, Inheritance, Polymorphism, Abstraction)',
          'Build CLI Object-Oriented Financial Tracker in Java & Python',
          'Complete algorithmic exercises on control flow & data structures'
        ]
      },
      {
        stageNumber: 2,
        stage: 'STAGE 2: Frontend Development',
        description: 'Build accessible, semantic, and modern responsive web interfaces using semantic HTML5, modern CSS3 layout paradigms, and strict static TypeScript.',
        targetSkills: ['HTML5', 'CSS3', 'JavaScript ES6+', 'TypeScript'],
        technologies: ['HTML5 Semantic Elements', 'CSS3 Flexbox & Grid', 'ESNext', 'TypeScript 5.x', 'DOM API'],
        estimatedDuration: '3-4 Weeks',
        learningObjectives: [
          'Structure accessible document trees adhering to WCAG 2.1 AA standards',
          'Create responsive fluid multi-column web layouts using modern CSS Flexbox and Grid',
          'Utilize TypeScript interfaces, type aliases, generics, and strict null checks'
        ],
        studyMaterials: [
          { title: 'MDN Semantic HTML5 & Modern CSS Reference', type: 'link', url: 'https://developer.mozilla.org/en-US/docs/Learn' },
          { title: 'TypeScript Official Handbook: The Basics & Generics', type: 'document', url: 'https://www.typescriptlang.org/docs/' },
          { title: 'Web.dev Learn CSS & Accessibility Essentials', type: 'link', url: 'https://web.dev/learn/css/' }
        ],
        freeCourses: [
          { title: 'Responsive Web Design Certification', provider: 'freeCodeCamp', url: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/', duration: '300 Hours', hasCertificate: true },
          { title: 'TypeScript Course for Beginners', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=gp5H0Vw39yw', duration: '2 Hours', hasCertificate: false },
          { title: 'JavaScript Algorithms and Data Structures', provider: 'freeCodeCamp', url: 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/', duration: 'Self-paced', hasCertificate: true }
        ],
        practicalExercises: [
          'Convert an untyped JavaScript DOM application to strict TypeScript with interfaces & generics',
          'Implement a fluid responsive layout using CSS Grid without media-query bloat',
          'Build an asynchronous fetch data grid with debounce and cancellation tokens'
        ],
        miniProjects: [
          { title: 'Interactive TypeScript Kanban Task Board', description: 'Strictly typed drag-and-drop task workflow persisted in localStorage.' },
          { title: 'Responsive Analytics Dashboard UI with Theme Switcher', description: 'Accessible desktop and mobile dashboard with CSS custom properties.' }
        ],
        assessment: 'Frontend Foundations & TypeScript Competency Assessment',
        recommendedActions: [
          'Build responsive layouts using CSS Flexbox & Grid',
          'Refactor JavaScript codebase to Strict TypeScript',
          'Implement asynchronous DOM event handling with error boundaries'
        ]
      },
      {
        stageNumber: 3,
        stage: 'STAGE 3: Frontend Frameworks',
        description: 'Master component-driven architecture, declarative state rendering, custom React hooks, Next.js 15 App Router, and React Server Components (RSC).',
        targetSkills: ['React.js', 'Next.js'],
        technologies: ['React 19', 'Next.js 15', 'App Router', 'React Server Components', 'Server Actions', 'SSR/SSG'],
        estimatedDuration: '4 Weeks',
        learningObjectives: [
          'Understand concurrent rendering, hooks lifecycle, memoization, and custom hooks',
          'Architect hybrid applications with Next.js App Router, separating Client and Server components',
          'Implement dynamic server actions, incremental static regeneration (ISR), and SEO optimization'
        ],
        studyMaterials: [
          { title: 'React.dev Official Documentation & Interactive Sandbox', type: 'link', url: 'https://react.dev/' },
          { title: 'Next.js 15 App Router Architecture Guide', type: 'document', url: 'https://nextjs.org/docs' },
          { title: 'Thinking in React & Component Design Patterns', type: 'notes', url: 'https://react.dev/learn/thinking-in-react' }
        ],
        freeCourses: [
          { title: 'React 18 / 19 Full Course 2025', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=bMknfKXIFA8', duration: '12 Hours', hasCertificate: false },
          { title: 'Next.js 15 Complete Course with Server Components', provider: 'Vercel Learn', url: 'https://nextjs.org/learn', duration: 'Self-paced', hasCertificate: true },
          { title: 'Scrimba Interactive React Bootcamp', provider: 'Scrimba', url: 'https://scrimba.com/learn/learnreact', duration: 'Self-paced', hasCertificate: false }
        ],
        practicalExercises: [
          'Create reusable custom hooks: useDebounce, useLocalStorage, and useFetchWithCache',
          'Configure dynamic server-side data fetching with Next.js App Router and caching tags',
          'Build an optimistic UI using React Server Actions and useTransition'
        ],
        miniProjects: [
          { title: 'Next.js 15 Tech Blog with Markdown & Server Actions', description: 'High-speed blog with ISR, dynamic slug routes, and real-time comment server actions.' },
          { title: 'Real-Time E-Commerce Storefront', description: 'Product catalog with optimistic cart state, faceted search, and server-side filtering.' }
        ],
        assessment: 'React & Next.js Advanced Architecture Assessment',
        recommendedActions: [
          'Master React custom hooks and concurrent rendering patterns',
          'Implement Next.js 15 App Router with Server Components & Actions',
          'Deploy dynamic SEO-friendly application with ISR and Route Handlers'
        ]
      },
      {
        stageNumber: 4,
        stage: 'STAGE 4: UI and Styling',
        description: 'Design production-grade design systems with utility-first CSS, responsive breakpoints, accessible design tokens, and rapid component development.',
        targetSkills: ['Tailwind CSS', 'Bootstrap', 'Responsive Design'],
        technologies: ['Tailwind CSS v3/v4', 'Bootstrap 5', 'PostCSS', 'CSS Variables', 'Fluid Layouts', 'WCAG AA'],
        estimatedDuration: '2-3 Weeks',
        learningObjectives: [
          'Master utility-first composition and rapid custom styling with Tailwind CSS',
          'Leverage Bootstrap grid systems, utilities, and pre-built accessible components',
          'Implement mobile-first fluid typography and dynamic dark/light design token systems'
        ],
        studyMaterials: [
          { title: 'Tailwind CSS Official Core Concepts Guide', type: 'link', url: 'https://tailwindcss.com/docs' },
          { title: 'Bootstrap 5 Layout & Component Documentation', type: 'link', url: 'https://getbootstrap.com/docs/5.3/getting-started/introduction/' },
          { title: 'Inclusive Components & Accessible Styling', type: 'document', url: 'https://inclusive-components.design/' }
        ],
        freeCourses: [
          { title: 'Tailwind CSS 3/4 Crash Course', provider: 'Traversy Media / YouTube', url: 'https://www.youtube.com/watch?v=dFgzv28UhCE', duration: '2 Hours', hasCertificate: false },
          { title: 'Bootstrap 5 Full Course', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=-qfEOE4vtxE', duration: '3 Hours', hasCertificate: false },
          { title: 'Web Accessibility: Designing for All', provider: 'Google / Udacity', url: 'https://www.udacity.com/course/web-accessibility--ud891', duration: '4 Weeks', hasCertificate: false }
        ],
        practicalExercises: [
          'Configure a custom Tailwind design token palette with dark/light mode switches',
          'Replicate a multi-page enterprise marketing site with responsive Bootstrap grid',
          'Audit and correct color contrast ratios and keyboard navigation focus rings'
        ],
        miniProjects: [
          { title: 'Modern SaaS Product Landing Page', description: 'High-converting responsive landing page built with Tailwind CSS and micro-interactions.' },
          { title: 'Accessible Multi-Device UI Component Library', description: 'Custom styled accessible modals, accordions, and dropdown menus.' }
        ],
        assessment: 'Responsive Web Design & Modern CSS Architecture Assessment',
        recommendedActions: [
          'Construct utility-first responsive layouts using Tailwind CSS',
          'Implement dark/light theme switching with CSS variables',
          'Audit and fix accessibility violations according to WCAG AA guidelines'
        ]
      },
      {
        stageNumber: 5,
        stage: 'STAGE 5: Backend Development',
        description: 'Understand asynchronous server runtimes, event loop mechanics, non-blocking I/O, middleware patterns, and layered server architectures with Node.js and Express.',
        targetSkills: ['Node.js', 'Express.js'],
        technologies: ['Node.js 20+', 'Express.js 5.x', 'Streams', 'Buffers', 'Cluster Module', 'Middleware'],
        estimatedDuration: '3-4 Weeks',
        learningObjectives: [
          'Master Node.js asynchronous event loop, microtask queue, and worker threads',
          'Build layered backend architectures (Router, Controller, Service, Repository)',
          'Implement secure global error handling, file streaming, and request validation pipelines'
        ],
        studyMaterials: [
          { title: 'Node.js Official Event Loop & Concurrency Guide', type: 'document', url: 'https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick' },
          { title: 'Express.js Routing, Middleware & Security Guide', type: 'link', url: 'https://expressjs.com/en/guide/routing.html' },
          { title: 'Production Node.js Architecture Checklist', type: 'notes', url: 'https://github.com/goldbergyoni/nodebestpractices' }
        ],
        freeCourses: [
          { title: 'Node.js and Express.js Full Course', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=Oe421EPjeBE', duration: '8 Hours', hasCertificate: false },
          { title: 'Backend Development and APIs Certification', provider: 'freeCodeCamp', url: 'https://www.freecodecamp.org/learn/back-end-development-and-apis/', duration: '300 Hours', hasCertificate: true },
          { title: 'Node.js Crash Course', provider: 'Dave Gray / YouTube', url: 'https://www.youtube.com/watch?v=f2EqECiTBL8', duration: '7 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Write custom Express middlewares for request correlation ID, latency tracking, and security headers',
          'Implement backpressure-aware file streaming and chunked downloads using Node.js Streams',
          'Create a background job queue using Node.js EventEmitter and timer queues'
        ],
        miniProjects: [
          { title: 'Scalable Express.js Microservice with Structured Logger', description: 'Layered backend with Winston/Morgan logging, rate-limiting, and centralized error handling.' },
          { title: 'High-Throughput Streaming File Processor', description: 'Chunked CSV validation and parsing service handling gigabyte-scale inputs.' }
        ],
        assessment: 'Node.js & Server-Side JavaScript Competency Assessment',
        recommendedActions: [
          'Build modular Express.js backends with layered architecture (Controller/Service)',
          'Implement streaming file processing pipelines using Node.js stream API',
          'Create centralized global error handler and structured logger'
        ]
      },
      {
        stageNumber: 6,
        stage: 'STAGE 6: API Development',
        description: 'Design and document stateless, idempotent, and production-grade RESTful web APIs with standard HTTP verbs, JSON contracts, pagination, and external integrations.',
        targetSkills: ['REST API', 'JSON', 'CRUD', 'API Integration'],
        technologies: ['REST Architectural Principles', 'JSON Schema', 'OpenAPI 3.0', 'Swagger', 'HTTP Codes', 'Axios'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Design stateless RESTful APIs adhering strictly to RFC HTTP methods and status semantics',
          'Implement scalable cursor-based pagination, dynamic sorting, and field-level filtering',
          'Integrate third-party external web services with retry backoff and circuit-breaking'
        ],
        studyMaterials: [
          { title: 'Google Cloud API Design Guide', type: 'document', url: 'https://cloud.google.com/apis/design' },
          { title: 'OpenAPI 3.0 Specification & Swagger Interactive Documentation', type: 'link', url: 'https://swagger.io/specification/' },
          { title: 'RESTful API Best Practices & HTTP Status Code Matrix', type: 'notes', url: 'https://restfulapi.net/' }
        ],
        freeCourses: [
          { title: 'REST APIs with Postman and Express', provider: 'freeCodeCamp', url: 'https://www.freecodecamp.org/news/rest-api-design-best-practices/', duration: 'Self-paced', hasCertificate: false },
          { title: 'Designing RESTful APIs', provider: 'Udacity', url: 'https://www.udacity.com/course/designing-restful-apis--ud388', duration: '3 Weeks', hasCertificate: false },
          { title: 'API Design and OpenAPI Integration', provider: 'freeCodeCamp / YouTube', url: 'https://www.youtube.com/watch?v=7YcW25PHnAA', duration: '2 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Implement cursor-based and offset-based pagination on large datasets in Express',
          'Generate OpenAPI/Swagger interactive documentation from JSDoc comments',
          'Build a resilient third-party webhook receiver with payload signature verification'
        ],
        miniProjects: [
          { title: 'Full-Featured RESTful Catalog API', description: 'Complete CRUD with search, category filtering, multi-field sorting, and Swagger UI.' },
          { title: 'Multi-Provider Currency & Weather Aggregator Gateway', description: 'Stateless proxy combining multiple upstream APIs with in-memory caching.' }
        ],
        assessment: 'RESTful API Design & Integration Assessment',
        recommendedActions: [
          'Build stateless RESTful APIs adhering to standard HTTP verbs and status codes',
          'Implement robust cursor-based pagination, field filtering, and searching',
          'Integrate third-party web APIs with error handling and circuit breaker patterns'
        ]
      },
      {
        stageNumber: 7,
        stage: 'STAGE 7: Database',
        description: 'Master relational schema design, normalization, ACID transactions, complex SQL queries, and NoSQL flexible document modeling across PostgreSQL, MySQL, and MongoDB.',
        targetSkills: ['PostgreSQL', 'MySQL', 'MongoDB'],
        technologies: ['PostgreSQL 16', 'MySQL 8', 'MongoDB 7', 'SQL (DDL, DML, DCL)', 'B-Tree & GIN Indexes', 'Aggregation Pipelines'],
        estimatedDuration: '4 Weeks',
        learningObjectives: [
          'Design normalized relational schemas (1NF through 3NF) with foreign key constraints',
          'Write high-performance SQL queries using multi-table JOINs, subqueries, and window functions',
          'Model unstructured and nested document hierarchies with MongoDB aggregation pipelines'
        ],
        studyMaterials: [
          { title: 'PostgreSQL Official Documentation: Queries, Indexes, & Transactions', type: 'document', url: 'https://www.postgresql.org/docs/' },
          { title: 'MongoDB University Data Modeling & Aggregation Guides', type: 'link', url: 'https://www.mongodb.com/docs/' },
          { title: 'Use The Index, Luke: A Guide to Database Performance', type: 'notes', url: 'https://use-the-index-luke.com/' }
        ],
        freeCourses: [
          { title: 'PostgreSQL Tutorial for Beginners', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=qw--VYLpxG4', duration: '4 Hours', hasCertificate: false },
          { title: 'Relational Database Certification', provider: 'freeCodeCamp', url: 'https://www.freecodecamp.org/learn/relational-database/', duration: '300 Hours', hasCertificate: true },
          { title: 'MongoDB Complete Course', provider: 'MongoDB University / YouTube', url: 'https://www.youtube.com/watch?v=ofme2o29ngU', duration: '3 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Write complex SQL queries with multiple JOINs, subqueries, and window functions (RANK, DENSE_RANK)',
          'Build a multi-stage MongoDB Aggregation pipeline for user engagement and revenue reporting',
          'Inspect query execution plans with EXPLAIN ANALYZE and implement covering indexes'
        ],
        miniProjects: [
          { title: 'E-Commerce Relational Database in PostgreSQL', description: 'Normalized database with transactional inventory deduction and ACID checkout constraints.' },
          { title: 'Social Activity Feed Document Store in MongoDB', description: 'High-throughput document model with fan-out indexing and aggregation pipelines.' }
        ],
        assessment: 'Relational (SQL) & NoSQL Database Engineering Assessment',
        recommendedActions: [
          'Design normalized relational databases and execute ACID transactions',
          'Implement indexing strategies to optimize query execution plans',
          'Construct MongoDB aggregation pipelines for deep data insights'
        ]
      },
      {
        stageNumber: 8,
        stage: 'STAGE 8: ORM and Data Modeling',
        description: 'Accelerate type-safe data access, automated schema migrations, declarative relations, and document lifecycle hooks with Prisma and Mongoose.',
        targetSkills: ['Prisma', 'Mongoose'],
        technologies: ['Prisma ORM', 'Mongoose ODM', 'Prisma Migrate', 'Type-Safe Queries', 'Validation Hooks', 'Virtuals'],
        estimatedDuration: '2-3 Weeks',
        learningObjectives: [
          'Define declarative relational schemas and manage automated migrations using Prisma',
          'Execute type-safe database queries with zero runtime type surprises',
          'Implement schema validation, virtual attributes, and pre/post hooks with Mongoose'
        ],
        studyMaterials: [
          { title: 'Prisma Official Documentation: Relations, Client, & Migrations', type: 'link', url: 'https://www.prisma.io/docs' },
          { title: 'Mongoose Documentation: Schemas, Middleware, & Virtuals', type: 'document', url: 'https://mongoosejs.com/docs/' },
          { title: 'Data Modeling in Modern Web Applications', type: 'notes', url: 'https://www.prisma.io/dataguide' }
        ],
        freeCourses: [
          { title: 'Prisma ORM Crash Course', provider: 'freeCodeCamp / YouTube', url: 'https://www.youtube.com/watch?v=RebA5J-rlhU', duration: '2 Hours', hasCertificate: false },
          { title: 'Mongoose & Node.js Masterclass', provider: 'freeCodeCamp', url: 'https://www.freecodecamp.org/news/introduction-to-mongoose-for-mongodb-and-nodejs/', duration: 'Self-paced', hasCertificate: false },
          { title: 'Type-Safe Database Architecture with TypeScript & Prisma', provider: 'YouTube', url: 'https://www.youtube.com/watch?v=FMnlyi60avU', duration: '2 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Define one-to-many and many-to-many relations in schema.prisma and execute migrations',
          'Eliminate N+1 database queries using Prisma include and select clauses',
          'Implement Mongoose pre-save hooks for automated bcrypt password hashing and timestamps'
        ],
        miniProjects: [
          { title: 'Type-Safe Multi-Tenant SaaS Backend with Prisma', description: 'PostgreSQL database access layer with tenant isolation and automated schema migrations.' },
          { title: 'Content Management System with Mongoose', description: 'MongoDB modeling with schema validation, virtual field calculation, and document population.' }
        ],
        assessment: 'ORM & Data Access Layer Architecture Assessment',
        recommendedActions: [
          'Define declarative schemas and manage database migrations using Prisma',
          'Enforce schema validation and pre-save lifecycle hooks with Mongoose',
          'Optimize N+1 query problems in ORMs using eager loading and select projection'
        ]
      },
      {
        stageNumber: 9,
        stage: 'STAGE 9: Authentication',
        description: 'Implement enterprise security protocols, stateless token verification, OAuth 2.0 social login, session management, and granular Role-Based Access Control (RBAC).',
        targetSkills: ['JWT', 'OAuth 2.0', 'Session Authentication'],
        technologies: ['JSON Web Tokens', 'OAuth 2.0 / OIDC', 'HTTP-Only Cookies', 'Bcrypt / Argon2', 'RBAC Middleware', 'CSRF Protection'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Understand cryptographic signing, asymmetric keys, and stateless authentication with JWTs',
          'Configure OAuth 2.0 authorization code grant flows with providers like Google & GitHub',
          'Implement secure refresh token rotation stored in HttpOnly, SameSite strict cookies'
        ],
        studyMaterials: [
          { title: 'RFC 7519: JSON Web Token (JWT) Standard', type: 'document', url: 'https://datatracker.ietf.org/doc/html/rfc7519' },
          { title: 'OAuth 2.0 Simplified by Aaron Parecki', type: 'link', url: 'https://www.oauth.com/' },
          { title: 'OWASP Authentication & Session Management Cheat Sheet', type: 'notes', url: 'https://cheatsheetseries.owasp.org/' }
        ],
        freeCourses: [
          { title: 'JWT Authentication in Node.js & React', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=mbsmsi7l3r4', duration: '2.5 Hours', hasCertificate: false },
          { title: 'OAuth 2.0 and OpenID Connect Explained', provider: 'Okta Developer / YouTube', url: 'https://www.youtube.com/watch?v=996OiexHze0', duration: '1 Hour', hasCertificate: false },
          { title: 'Web Security & Authentication Masterclass', provider: 'freeCodeCamp', url: 'https://www.freecodecamp.org/news/user-authentication-with-jwt-and-node-js/', duration: 'Self-paced', hasCertificate: false }
        ],
        practicalExercises: [
          'Build JWT access token & refresh token rotation with blacklist revocation in Redis',
          'Integrate Google OAuth 2.0 login into an Express backend with Passport.js',
          'Create a reusable RBAC authorization middleware protecting routes by role hierarchy'
        ],
        miniProjects: [
          { title: 'Centralized Identity & Auth Microservice', description: 'Secure auth service featuring JWT rotation, password reset links, and email confirmation.' },
          { title: 'Multi-Role Portal with Strict RBAC', description: 'Application enforcing granular permissions across Admin, Recruiter, and Student personas.' }
        ],
        assessment: 'Web Security & Authentication Engineering Assessment',
        recommendedActions: [
          'Implement secure JWT token rotation stored in HTTP-only secure cookies',
          'Integrate third-party OAuth 2.0 providers (Google, GitHub)',
          'Protect APIs with Role-Based Access Control (RBAC) middleware'
        ]
      },
      {
        stageNumber: 10,
        stage: 'STAGE 10: AI Integration',
        description: 'Incorporate modern Large Language Model APIs (Google Gemini, OpenAI GPT-4o) into production applications using structured JSON schemas and real-time streaming.',
        targetSkills: ['LLM APIs', 'OpenAI API', 'Gemini API'],
        technologies: ['Google Gemini 1.5/2.0 API', 'OpenAI API (GPT-4o)', 'Structured Outputs', 'Server-Sent Events (SSE)', 'Prompt Schemas'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Integrate multimodal Gemini and OpenAI APIs into backend Node.js services',
          'Enforce strict JSON schema structured outputs for deterministic response parsing',
          'Implement real-time token streaming to frontend UIs using Server-Sent Events (SSE)'
        ],
        studyMaterials: [
          { title: 'Google Gemini API Developer Documentation & SDKs', type: 'link', url: 'https://ai.google.dev/docs' },
          { title: 'OpenAI API Reference: Structured Outputs & Function Calling', type: 'document', url: 'https://platform.openai.com/docs' },
          { title: 'Prompt Engineering Guide: System Instructions & Grounding', type: 'notes', url: 'https://www.promptingguide.ai/' }
        ],
        freeCourses: [
          { title: 'Gemini API Course for Developers', provider: 'DeepLearning.AI', url: 'https://www.deeplearning.ai/short-courses/gemini-api/', duration: '1 Hour', hasCertificate: true },
          { title: 'ChatGPT Prompt Engineering for Developers', provider: 'DeepLearning.AI', url: 'https://www.deeplearning.ai/short-courses/chatgpt-prompt-eng/', duration: '1 Hour', hasCertificate: true },
          { title: 'Building AI Applications with LLM APIs', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=1bUy-1hGZpI', duration: '3 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Call Google Gemini API to analyze candidate resumes into validated JSON schemas',
          'Build an Express SSE endpoint that streams AI answers chunk-by-chunk to the browser',
          'Implement exponential backoff retry and circuit-breaking when LLM rate limits are hit'
        ],
        miniProjects: [
          { title: 'AI Resume Parser & Matcher with Gemini API', description: 'Upload resumes, extract structured skills via Gemini, and match against job descriptions.' },
          { title: 'Real-Time Technical Interview Simulator with Streaming', description: 'Interactive AI interviewer evaluating code answers with instant streaming feedback.' }
        ],
        assessment: 'LLM API Integration & AI Backend Systems Assessment',
        recommendedActions: [
          'Connect Gemini API to generate structured outputs adhering to JSON schemas',
          'Implement Server-Sent Events (SSE) for streaming conversational AI responses',
          'Build defensive API wrappers with exponential backoff and fallback models'
        ]
      },
      {
        stageNumber: 11,
        stage: 'STAGE 11: AI Application Skills',
        description: 'Design zero-hallucination prompt architectures, conversational agents with memory, and Retrieval-Augmented Generation (RAG) pipelines over proprietary knowledge bases.',
        targetSkills: ['Prompt Engineering', 'RAG', 'AI Chatbot', 'AI Agents'],
        technologies: ['Few-Shot Prompting', 'Chain-of-Thought (CoT)', 'RAG Pipelines', 'Document Chunking', 'Autonomous Tool Calling'],
        estimatedDuration: '3-4 Weeks',
        learningObjectives: [
          'Master few-shot prompting, chain-of-thought reasoning, and system persona steering',
          'Construct complete RAG pipelines: document ingestion, chunking, retrieval, and synthesis',
          'Build autonomous tool-calling agents capable of searching databases and executing APIs'
        ],
        studyMaterials: [
          { title: 'Anthropic Interactive Prompt Engineering Tutorial', type: 'link', url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview' },
          { title: 'Retrieval-Augmented Generation (RAG) Architecture Overview', type: 'document', url: 'https://research.ibm.com/blog/retrieval-augmented-generation-RAG' },
          { title: 'Building Effective Agents by Anthropic Research', type: 'notes', url: 'https://www.anthropic.com/research/building-effective-agents' }
        ],
        freeCourses: [
          { title: 'LangChain for LLM Application Development', provider: 'DeepLearning.AI', url: 'https://www.deeplearning.ai/short-courses/langchain-for-llm-development/', duration: '1 Hour', hasCertificate: true },
          { title: 'Building Systems with the ChatGPT API', provider: 'DeepLearning.AI', url: 'https://www.deeplearning.ai/short-courses/building-systems-with-chatgpt/', duration: '1 Hour', hasCertificate: true },
          { title: 'AI Agents in Practice', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=F8NKVhkZZWI', duration: '2.5 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Formulate few-shot and chain-of-thought prompt templates producing 99%+ consistent JSON',
          'Implement sliding-window document chunking with character and token overlaps',
          'Create an AI agent with tool-calling capabilities that queries local SQLite databases'
        ],
        miniProjects: [
          { title: 'Enterprise Customer Support AI Chatbot with Memory', description: 'Multi-turn conversational assistant with conversation history and dynamic FAQ retrieval.' },
          { title: 'Autonomous Career Mentor Agent', description: 'Agent that searches live jobs, audits user resume weaknesses, and writes tailored applications.' }
        ],
        assessment: 'RAG Architectures & AI Agent Development Assessment',
        recommendedActions: [
          'Design few-shot and chain-of-thought prompt templates for zero hallucination',
          'Construct a Retrieval-Augmented Generation (RAG) pipeline over PDF documents',
          'Implement an autonomous tool-calling AI agent with execution feedback loop'
        ]
      },
      {
        stageNumber: 12,
        stage: 'STAGE 12: AI Database and Frameworks',
        description: 'Harness high-dimensional vector embeddings, vector similarity indexing (PGVector/ChromaDB), and orchestration frameworks (LangChain, LlamaIndex).',
        targetSkills: ['Vector Database', 'Embeddings', 'Semantic Search', 'LangChain', 'LlamaIndex'],
        technologies: ['PGVector', 'ChromaDB', 'Pinecone', 'Text Embeddings', 'LangChain.js', 'LlamaIndex TS'],
        estimatedDuration: '3-4 Weeks',
        learningObjectives: [
          'Understand vector spaces, cosine similarity, Euclidean distance, and HNSW indexes',
          'Set up vector extensions in PostgreSQL with PGVector for unified relational and vector storage',
          'Orchestrate complex multi-source document ingestion and Q&A using LangChain and LlamaIndex'
        ],
        studyMaterials: [
          { title: 'Pinecone Vector Database Architecture Guide', type: 'link', url: 'https://www.pinecone.io/learn/vector-database/' },
          { title: 'PGVector Official PostgreSQL Extension Documentation', type: 'document', url: 'https://github.com/pgvector/pgvector' },
          { title: 'LangChain & LlamaIndex Official Developer Guides', type: 'notes', url: 'https://js.langchain.com/docs/' }
        ],
        freeCourses: [
          { title: 'Vector Databases: from Embeddings to Applications', provider: 'DeepLearning.AI', url: 'https://www.deeplearning.ai/short-courses/vector-databases-embeddings-applications/', duration: '1 Hour', hasCertificate: true },
          { title: 'Building Applications with Vector Databases', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=ySus5ZS0b94', duration: '2 Hours', hasCertificate: false },
          { title: 'LangChain.js Tutorial for Full Stack Developers', provider: 'YouTube', url: 'https://www.youtube.com/watch?v=1bUy-1hGZpI', duration: '2.5 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Generate 768-dimensional embeddings using Gemini text-embedding models',
          'Perform fast nearest-neighbor similarity searches using PGVector and HNSW index',
          'Ingest PDF documentation into ChromaDB and query it via LangChain retrieval chain'
        ],
        miniProjects: [
          { title: 'Semantic Code Search Engine with PGVector', description: 'Indexes GitHub repositories into vector embeddings and executes natural language code discovery.' },
          { title: 'Multi-Document Knowledge Q&A Engine with LlamaIndex', description: 'Ingests multiple product manuals and delivers citation-backed answers.' }
        ],
        assessment: 'Vector Databases & Embedding Architecture Assessment',
        recommendedActions: [
          'Store and index high-dimensional embeddings using Vector Databases (PGVector/Chroma)',
          'Execute cosine similarity queries to power semantic search',
          'Chain vector retrieval with LLMs using LangChain and LlamaIndex'
        ]
      },
      {
        stageNumber: 13,
        stage: 'STAGE 13: Version Control',
        description: 'Collaborate effectively in modern engineering teams using Git CLI, trunk-based and GitFlow branching strategies, interactive rebasing, and GitHub PR reviews.',
        targetSkills: ['Git', 'GitHub'],
        technologies: ['Git CLI 2.40+', 'GitHub', 'Trunk-Based Development', 'Interactive Rebase', 'Conventional Commits'],
        estimatedDuration: '2 Weeks',
        learningObjectives: [
          'Master Git internal data model (blobs, trees, commits, tags, and HEAD)',
          'Resolve complex 3-way merge conflicts and perform clean interactive rebasing',
          'Establish team collaboration standards with PR templates, squash commits, and branch protections'
        ],
        studyMaterials: [
          { title: 'Pro Git Book by Scott Chacon and Ben Straub', type: 'document', url: 'https://git-scm.com/book/en/v2' },
          { title: 'GitHub Skills: Interactive Tutorials on PRs & Branching', type: 'link', url: 'https://skills.github.com/' },
          { title: 'Conventional Commits 1.0.0 Specification', type: 'notes', url: 'https://www.conventionalcommits.org/' }
        ],
        freeCourses: [
          { title: 'Git and GitHub for Beginners - Full Course', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=RGOj5yH7evk', duration: '1 Hour', hasCertificate: false },
          { title: 'Version Control with Git', provider: 'Atlassian / Coursera', url: 'https://www.coursera.org/learn/version-control-with-git', duration: '4 Weeks', hasCertificate: true },
          { title: 'Advanced Git: Rebasing, Cherry-Picking & Reflog', provider: 'YouTube', url: 'https://www.youtube.com/watch?v=qsTthZi23VE', duration: '1.5 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Simulate and resolve conflicting branch edits across multiple team branches',
          'Clean messy local commit histories using git rebase -i to squash and reword commits',
          'Configure pre-commit hooks using Husky and lint-staged to enforce code linting'
        ],
        miniProjects: [
          { title: 'Open-Source Collaborative Project Repository', description: 'Repository configured with branch protection rules, PR templates, and automated labels.' },
          { title: 'Automated Git Release & Changelog Suite', description: 'Scripted pipeline that parses conventional commits to generate release tags and changelogs.' }
        ],
        assessment: 'Advanced Git & Collaborative Software Development Assessment',
        recommendedActions: [
          'Master Git CLI commands (branch, rebase, cherry-pick, stash, revert)',
          'Manage feature branches and resolve complex merge conflicts',
          'Establish GitHub repository branch protection rules and code review templates'
        ]
      },
      {
        stageNumber: 14,
        stage: 'STAGE 14: DevOps',
        description: 'Package applications into reproducible Docker containers, optimize multi-stage builds, orchestrate multi-tier environments, and automate CI/CD pipelines with GitHub Actions.',
        targetSkills: ['Docker', 'CI/CD', 'GitHub Actions'],
        technologies: ['Docker', 'Docker Compose', 'Multi-Stage Dockerfile', 'GitHub Actions', 'Linux Containers'],
        estimatedDuration: '3-4 Weeks',
        learningObjectives: [
          'Containerize full stack Node.js and React applications using lightweight Alpine/Distroless bases',
          'Orchestrate local multi-container development environments with Docker Compose',
          'Automate continuous integration pipelines that run linting, unit tests, and build checks on pull requests'
        ],
        studyMaterials: [
          { title: 'Docker Official Documentation: Dockerfile Best Practices', type: 'document', url: 'https://docs.docker.com/develop/develop-images/dockerfile_best-practices/' },
          { title: 'GitHub Actions Workflow Syntax & Automation Guide', type: 'link', url: 'https://docs.github.com/en/actions' },
          { title: 'The DevOps Handbook: Principles of Flow and Feedback', type: 'notes', url: 'https://itrevolution.com/book/the-devops-handbook/' }
        ],
        freeCourses: [
          { title: 'Docker Tutorial for Beginners', provider: 'TechWorld with Nana / freeCodeCamp', url: 'https://www.youtube.com/watch?v=3c-iBn73dDE', duration: '3 Hours', hasCertificate: false },
          { title: 'GitHub Actions Full Course', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=R8_veQiYBjI', duration: '2 Hours', hasCertificate: false },
          { title: 'DevOps Foundations', provider: 'LinkedIn Learning / YouTube', url: 'https://www.youtube.com/watch?v=Wvf0mBNGjVc', duration: '1.5 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Write a multi-stage Dockerfile for Next.js reducing final image size from 1.2GB to 85MB',
          'Configure a docker-compose.yml running frontend, backend, PostgreSQL, and Redis',
          'Author a GitHub Actions matrix workflow running tests across Node 18, 20, and 22'
        ],
        miniProjects: [
          { title: 'Multi-Container Microservice Stack via Docker Compose', description: 'Production-ready local cluster with Nginx reverse proxy, Node.js API, and PostgreSQL.' },
          { title: 'Zero-Click CI/CD Release Pipeline with GitHub Actions', description: 'Automated workflow that runs tests, builds Docker containers, and publishes images.' }
        ],
        assessment: 'Docker & CI/CD Pipeline Engineering Assessment',
        recommendedActions: [
          'Containerize applications with multi-stage Dockerfiles',
          'Orchestrate local multi-service architecture using Docker Compose',
          'Build automated test-and-lint CI pipelines using GitHub Actions'
        ]
      },
      {
        stageNumber: 15,
        stage: 'STAGE 15: Cloud',
        description: 'Deploy resilient cloud architectures, manage object storage, serverless functions, compute instances, and least-privilege IAM policies across AWS, Azure, and Google Cloud.',
        targetSkills: ['AWS', 'Azure', 'Google Cloud'],
        technologies: ['AWS (S3, EC2, Lambda, RDS)', 'GCP (Cloud Run, Cloud Storage)', 'Azure (App Services)', 'IAM', 'VPC'],
        estimatedDuration: '3-4 Weeks',
        learningObjectives: [
          'Understand core cloud paradigms: IaaS, PaaS, and Serverless computing',
          'Deploy containerized workloads to managed serverless container platforms (Cloud Run / AWS App Runner)',
          'Secure cloud assets with IAM least-privilege roles, security groups, and presigned storage URLs'
        ],
        studyMaterials: [
          { title: 'AWS Cloud Practitioner Essentials Guide', type: 'link', url: 'https://aws.amazon.com/training/digital/aws-cloud-practitioner-essentials/' },
          { title: 'Google Cloud Architecture Framework & Cloud Run Docs', type: 'document', url: 'https://cloud.google.com/architecture/framework' },
          { title: 'Microsoft Learn: Azure Fundamentals Core Services', type: 'notes', url: 'https://learn.microsoft.com/en-us/training/paths/azure-fundamentals/' }
        ],
        freeCourses: [
          { title: 'AWS Certified Cloud Practitioner Full Course', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=SOTamWNgDKc', duration: '14 Hours', hasCertificate: false },
          { title: 'Google Cloud Fundamentals: Core Infrastructure', provider: 'Google / Coursera', url: 'https://www.coursera.org/learn/gcp-fundamentals', duration: 'Self-paced', hasCertificate: true },
          { title: 'Microsoft Azure Fundamentals Certification Course', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=NKEFW2WJb4I', duration: '3 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Deploy a containerized Express REST API to Google Cloud Run with automatic scaling',
          'Configure a private AWS S3 bucket with presigned URLs for secure client uploads',
          'Author an IAM policy granting read-only access to specific database clusters'
        ],
        miniProjects: [
          { title: 'Serverless Image Optimization Pipeline with AWS Lambda & S3', description: 'Event-driven image processor creating thumbnails upon S3 upload.' },
          { title: 'High-Availability Web App on Google Cloud Run with Managed SQL', description: 'Production deployment with managed PostgreSQL and custom SSL domain routing.' }
        ],
        assessment: 'Cloud Architecture & Infrastructure Engineering Assessment',
        recommendedActions: [
          'Provision cloud resources and manage secure IAM credentials',
          'Deploy containerized web services on serverless cloud platforms (Cloud Run / AWS ECS)',
          'Configure private cloud storage buckets with presigned URLs for user uploads'
        ]
      },
      {
        stageNumber: 16,
        stage: 'STAGE 16: Testing',
        description: 'Ensure software reliability and regression safety with comprehensive unit testing, mocking, integration testing API routes with Supertest, and automated Postman test suites.',
        targetSkills: ['Jest', 'Postman', 'API Testing'],
        technologies: ['Jest', 'Supertest', 'Vitest', 'Postman / Newman', 'Test Doubles (Mocks, Spies)', 'Code Coverage'],
        estimatedDuration: '2-3 Weeks',
        learningObjectives: [
          'Practice Test-Driven Development (TDD) principles to write maintainable code',
          'Write isolated unit tests using spies, stubs, and mock implementations in Jest',
          'Conduct comprehensive integration testing against API endpoints and automate Postman via Newman'
        ],
        studyMaterials: [
          { title: 'Jest Official Documentation: Matchers, Mock Functions, & Async', type: 'document', url: 'https://jestjs.io/docs/getting-started' },
          { title: 'Postman Documentation: Writing Scripted API Tests & Automation', type: 'link', url: 'https://learning.postman.com/docs/tests-and-scripts/write-scripts/intro-to-scripts/' },
          { title: 'Practical Test Pyramid & Testing Strategies', type: 'notes', url: 'https://martinfowler.com/articles/practical-test-pyramid.html' }
        ],
        freeCourses: [
          { title: 'Jest Crash Course - Unit Testing in JavaScript', provider: 'Traversy Media / YouTube', url: 'https://www.youtube.com/watch?v=7r4xVDI2vho', duration: '1 Hour', hasCertificate: false },
          { title: 'Postman API Testing Full Course', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=VywxIQ2ZXw4', duration: '1.5 Hours', hasCertificate: false },
          { title: 'Automated Testing with Vitest and Supertest', provider: 'YouTube', url: 'https://www.youtube.com/watch?v=L1iW8Qf3pBw', duration: '2 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Write Jest unit tests testing all edge cases of authentication token validation logic',
          'Build an integration test suite testing all CRUD routes with in-memory database mocks',
          'Create a Postman test suite with environment variables and run it in the terminal with Newman'
        ],
        miniProjects: [
          { title: 'Comprehensive Unit & Integration Test Suite', description: '100% branch test coverage suite for an e-commerce order checkout pipeline.' },
          { title: 'Automated Postman & Newman API Regression Suite', description: 'Exported Postman collection automated within a GitHub Actions CI workflow.' }
        ],
        assessment: 'Automated Software Testing & Quality Assurance Assessment',
        recommendedActions: [
          'Write unit tests with Jest/Vitest using spies, stubs, and mock data',
          'Conduct integration tests against API endpoints using Supertest',
          'Automate Postman collections with assertions in CI/CD pipeline via Newman'
        ]
      },
      {
        stageNumber: 17,
        stage: 'STAGE 17: Deployment',
        description: 'Deploy live production web systems using modern PaaS platforms (Vercel, Render), manage production DNS records, configure SSL certificates, and execute zero-downtime rollouts.',
        targetSkills: ['Vercel', 'Render', 'Cloud Deployment'],
        technologies: ['Vercel Edge Network', 'Render Web Services', 'Custom DNS (A, CNAME)', 'Let\'s Encrypt SSL', 'Zero-Downtime Rollouts'],
        estimatedDuration: '2 Weeks',
        learningObjectives: [
          'Deploy modern full-stack web applications to edge networks like Vercel with preview URLs',
          'Host backend APIs and background workers on Render with automated database connections',
          'Configure custom domains, apex DNS routing, SSL/TLS certificates, and encrypted secrets'
        ],
        studyMaterials: [
          { title: 'Vercel Deployment & Edge Network Architecture Guide', type: 'link', url: 'https://vercel.com/docs' },
          { title: 'Render Platform Documentation: Web Services & Managed Databases', type: 'document', url: 'https://render.com/docs' },
          { title: 'Cloudflare DNS & Production Web Hosting Best Practices', type: 'notes', url: 'https://developers.cloudflare.com/dns/' }
        ],
        freeCourses: [
          { title: 'Deploying Full Stack Apps on Vercel and Render', provider: 'freeCodeCamp', url: 'https://www.freecodecamp.org/news/how-to-deploy-a-react-app-with-a-node-backend-to-render/', duration: 'Self-paced', hasCertificate: false },
          { title: 'Web Hosting and DNS Configuration Explained', provider: 'YouTube', url: 'https://www.youtube.com/watch?v=Wj0vh1tO51g', duration: '1 Hour', hasCertificate: false },
          { title: 'Production Deployment & Monitoring Masterclass', provider: 'YouTube', url: 'https://www.youtube.com/watch?v=2vS4U8H1i4w', duration: '2 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Deploy a Next.js application to Vercel with branch preview environments and environment variables',
          'Deploy an Express backend with MongoDB Atlas to Render and verify health check endpoints',
          'Point a custom domain to deployed services with Cloudflare DNS proxying and strict SSL'
        ],
        miniProjects: [
          { title: 'Live Production Full Stack SaaS Deployment', description: 'Next.js frontend on Vercel connected to Express/PostgreSQL on Render with custom apex domain.' },
          { title: 'Zero-Downtime Rolling Deployment with Health Checks', description: 'Production rollout strategy featuring health probe endpoints and automatic rollback.' }
        ],
        assessment: 'Production Web Deployment & Live System Administration Assessment',
        recommendedActions: [
          'Deploy dynamic frontend apps to Vercel with preview environments',
          'Host scalable backend APIs on Render/Railway with environment variable encryption',
          'Configure custom domains, DNS routing, and automatic SSL/TLS certification'
        ]
      },
      {
        stageNumber: 18,
        stage: 'STAGE 18: Core Computer Science',
        description: 'Build algorithmic mastery (sorting, searching, trees, graphs, DP), understand OS concurrency (threads, race conditions), DBMS internals, and networking protocols (TCP/IP, HTTP).',
        targetSkills: ['Data Structures', 'Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Networking'],
        technologies: ['Big-O Analysis', 'Trees & Graphs', 'Dynamic Programming', 'TCP/IP Handshake', 'OS Threading', 'B-Trees'],
        estimatedDuration: '4-6 Weeks',
        learningObjectives: [
          'Master fundamental data structures: Hash Tables, Binary Search Trees, Heaps, and Graphs',
          'Solve algorithmic challenges using dynamic programming, greedy algorithms, and graph traversals',
          'Understand operating system concurrency, virtual memory, DBMS transactions, and OSI layers'
        ],
        studyMaterials: [
          { title: 'Introduction to Algorithms (CLRS) & LeetCode 75 Curated', type: 'document', url: 'https://leetcode.com/studyplan/leetcode-75/' },
          { title: 'Operating Systems: Three Easy Pieces (OSTEP)', type: 'link', url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/' },
          { title: 'Computer Networking: A Top-Down Approach Notes', type: 'notes', url: 'https://github.com/moranzcw/Computer-Networking-A-Top-Down-Approach-NOTES' }
        ],
        freeCourses: [
          { title: 'MIT 6.006: Introduction to Algorithms', provider: 'MIT OpenCourseWare / YouTube', url: 'https://www.youtube.com/playlist?list=PLUl4u3cNGP61Oq3tWYp6V_F-5jb5L2iHb', duration: '24 Lectures', hasCertificate: false },
          { title: 'Algorithms and Data Structures in Python / Java', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=pkYVOmU3MgA', duration: '5 Hours', hasCertificate: false },
          { title: 'Operating Systems Full Course', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=26QPDBe-NB8', duration: '6 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Implement Dijkstra\'s shortest path algorithm and A* search on weighted graphs',
          'Calculate formal Big-O time and space complexity for recursive algorithms with Master theorem',
          'Build a multi-threaded server simulation in Java demonstrating mutex locks and race condition prevention'
        ],
        miniProjects: [
          { title: 'Algorithmic Graph Pathfinding Visualizer', description: 'Interactive visualizer demonstrating BFS, DFS, and Dijkstra pathfinding over customizable mazes.' },
          { title: 'Custom In-Memory Key-Value Store with LRU Cache', description: 'Thread-safe cache implementing Least-Recently-Used eviction and O(1) lookups.' }
        ],
        assessment: 'Core Computer Science & Algorithmic Problem Solving Assessment',
        recommendedActions: [
          'Solve fundamental Data Structures & Algorithms problems (Trees, Graphs, DP)',
          'Analyze algorithmic time and space complexity with Big-O notation',
          'Understand OS threading, memory paging, and TCP/IP networking layers'
        ]
      },
      {
        stageNumber: 19,
        stage: 'STAGE 19: AI Development Tools',
        description: 'Supercharge developer productivity and coding velocity using modern AI tools: GitHub Copilot, Cursor AI IDE, ChatGPT, and automated AI test authoring and code reviews.',
        targetSkills: ['GitHub Copilot', 'Cursor', 'ChatGPT'],
        technologies: ['GitHub Copilot', 'Cursor AI IDE', 'ChatGPT 4o', 'AI Pair Programming', '.cursorrules Context', 'Automated Test Generation'],
        estimatedDuration: '2 Weeks',
        learningObjectives: [
          'Accelerate development workflows using AI pair programming in Cursor and GitHub Copilot',
          'Author project context rules (.cursorrules) to guide AI agents toward strict architecture patterns',
          'Leverage AI for rapid boilerplate generation, automated unit test writing, and security audits'
        ],
        studyMaterials: [
          { title: 'GitHub Copilot Documentation & Productivity Guide', type: 'link', url: 'https://docs.github.com/en/copilot' },
          { title: 'Cursor AI IDE Official Documentation: Composer & Rules', type: 'document', url: 'https://docs.cursor.com/' },
          { title: 'OpenAI ChatGPT Best Practices for Developers', type: 'notes', url: 'https://platform.openai.com/docs/guides/prompt-engineering' }
        ],
        freeCourses: [
          { title: 'GitHub Copilot: AI-Powered Developer Workflows', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=Fi3AJZZregE', duration: '1 Hour', hasCertificate: false },
          { title: 'Mastering Cursor AI IDE for Engineers', provider: 'YouTube', url: 'https://www.youtube.com/watch?v=yk9lXobJ95E', duration: '1.5 Hours', hasCertificate: false },
          { title: 'AI-Driven Software Engineering Bootcamp', provider: 'freeCodeCamp', url: 'https://www.freecodecamp.org/news/ai-developer-tools-guide/', duration: 'Self-paced', hasCertificate: false }
        ],
        practicalExercises: [
          'Configure customized .cursorrules and system context files enforcing TypeScript coding standards',
          'Prompt GitHub Copilot to automatically generate exhaustive unit test edge cases for API routes',
          'Refactor a legacy synchronous module into clean async/await code using Cursor Composer'
        ],
        miniProjects: [
          { title: 'Rapid Prototype MVP Built with AI Pair Programming', description: 'Functional full-stack micro-SaaS application designed and coded in under 24 hours.' },
          { title: 'Automated AI Code Review Assistant', description: 'Scripted bot auditing pull requests for OWASP vulnerabilities and code quality.' }
        ],
        assessment: 'AI-Assisted Engineering & Modern Developer Productivity Assessment',
        recommendedActions: [
          'Configure .cursorrules and AI context files for automated project intelligence',
          'Accelerate test suite creation and edge-case discovery using GitHub Copilot',
          'Leverage AI chat assistants for rapid architecture prototyping and bug triage'
        ]
      }
    ]
  },

  'frontend-developer': {
    title: 'Frontend Developer',
    slug: 'frontend-developer',
    category: 'Frontend Engineering',
    estimatedDuration: '6-8 Months',
    description: 'Specialized path focused on crafting pixel-perfect, accessible, and high-performance user interfaces using React, Next.js, TypeScript, modern UI libraries, and frontend testing.',
    requiredSkills: [
      'HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js',
      'UI Design', 'Responsive Design', 'Accessibility', 'Frontend Testing', 'Deployment'
    ],
    stages: [
      {
        stageNumber: 1,
        stage: 'STAGE 1: Web Fundamentals & Semantic HTML',
        description: 'Master semantic HTML5 markup, document structure, accessible landmark elements, and metadata optimization.',
        targetSkills: ['HTML', 'Accessibility', 'Responsive Design'],
        technologies: ['HTML5 Semantic Elements', 'ARIA Roles', 'WCAG 2.1 AA Guidelines', 'SEO Metadata'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Construct semantic HTML document outlines adhering to accessibility guidelines',
          'Incorporate ARIA labels, live regions, and keyboard navigable landmarks',
          'Structure web pages for optimal search engine crawling and Open Graph previews'
        ],
        studyMaterials: [
          { title: 'MDN Web Docs: HTML Elements & Semantic Structure', type: 'link', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
          { title: 'WebAIM WCAG 2.1 AA Accessibility Checklist', type: 'document', url: 'https://webaim.org/standards/wcag/checklist' }
        ],
        freeCourses: [
          { title: 'Responsive Web Design Certification', provider: 'freeCodeCamp', url: 'https://www.freecodecamp.org/learn/2022/responsive-web-design/', duration: '300 Hours', hasCertificate: true }
        ],
        practicalExercises: [
          'Audit and fix accessibility violations on a complex webpage to achieve 100 on Lighthouse',
          'Build an accessible multi-level navigation menu completely operable by keyboard'
        ],
        miniProjects: [
          { title: 'Accessible Documentation Portal', description: 'Semantic, screen-reader friendly documentation portal with dynamic table of contents.' }
        ],
        assessment: 'Semantic HTML & Web Accessibility Assessment',
        recommendedActions: [
          'Master semantic HTML5 layout tags (<header>, <nav>, <main>, <section>, <article>, <footer>)',
          'Implement WCAG 2.1 AA keyboard accessibility and focus management',
          'Audit pages using Lighthouse and axe DevTools for zero accessibility errors'
        ]
      },
      {
        stageNumber: 2,
        stage: 'STAGE 2: Modern CSS & Responsive Design',
        description: 'Build fluid, responsive, and adaptive layouts with CSS Flexbox, CSS Grid, media queries, CSS variables, and fluid typography.',
        targetSkills: ['CSS', 'Responsive Design', 'UI Design'],
        technologies: ['CSS3 Flexbox', 'CSS Grid', 'CSS Custom Properties', 'Fluid Clamp()', 'Mobile-First'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Create complex responsive multi-column layouts using CSS Grid and Flexbox',
          'Design mobile-first architectures using modern CSS custom properties and theme tokens',
          'Master CSS transitions, keyframe animations, and micro-interactions'
        ],
        studyMaterials: [
          { title: 'CSS-Tricks Complete Guide to CSS Flexbox & Grid', type: 'link', url: 'https://css-tricks.com/' }
        ],
        freeCourses: [
          { title: 'CSS Full Course for Beginners', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=OXGznpKZ_sA', duration: '11 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Build a magazine grid layout that reorganizes dynamically across phone, tablet, and desktop',
          'Implement a zero-JavaScript dark mode toggle using CSS variables and prefers-color-scheme'
        ],
        miniProjects: [
          { title: 'Responsive Portfolio Showcase', description: 'Pixel-perfect portfolio website with theme switcher and fluid responsive typography.' }
        ],
        assessment: 'Modern CSS & Responsive Layout Assessment',
        recommendedActions: [
          'Design mobile-first responsive layouts with CSS Flexbox and Grid',
          'Implement fluid clamp() typography and dark/light mode tokens',
          'Build smooth UI transitions and micro-interactions'
        ]
      },
      {
        stageNumber: 3,
        stage: 'STAGE 3: Advanced JavaScript & DOM Mastery',
        description: 'Deep dive into JavaScript ES6+, asynchronous programming (Promises, async/await), event loop, closures, prototypes, and DOM manipulation.',
        targetSkills: ['JavaScript', 'HTML', 'CSS'],
        technologies: ['JavaScript ESNext', 'Event Loop', 'Fetch API', 'Closures', 'Custom Events', 'DOM API'],
        estimatedDuration: '4 Weeks',
        learningObjectives: [
          'Master asynchronous JavaScript execution, event delegation, and microtask queues',
          'Build custom state management and event emitter modules without third-party libraries',
          'Manipulate the DOM efficiently with minimal reflows and repaints'
        ],
        studyMaterials: [
          { title: 'JavaScript.info: The Modern JavaScript Tutorial', type: 'link', url: 'https://javascript.info/' }
        ],
        freeCourses: [
          { title: 'JavaScript Programming Course', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=jS4aFq5-91M', duration: '8 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Build an in-browser state manager with pub/sub architecture in vanilla JavaScript',
          'Implement an infinite scrolling list with IntersectionObserver and debounced API fetching'
        ],
        miniProjects: [
          { title: 'Vanilla JS Interactive Dashboard', description: 'High-performance interactive analytics dashboard with zero dependencies.' }
        ],
        assessment: 'Modern JavaScript & Asynchronous Architecture Assessment',
        recommendedActions: [
          'Master event loop, closures, prototypes, and ES6+ syntax',
          'Build responsive DOM widgets using IntersectionObserver and ResizeObserver',
          'Write custom pub/sub state manager in vanilla JavaScript'
        ]
      },
      {
        stageNumber: 4,
        stage: 'STAGE 4: TypeScript for Frontend Engineers',
        description: 'Bring type safety, compile-time error checking, and rich developer tooling to frontend applications with TypeScript.',
        targetSkills: ['TypeScript', 'JavaScript'],
        technologies: ['TypeScript 5.x', 'Interfaces', 'Generics', 'Utility Types', 'Strict Typing'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Define robust interfaces, union types, and utility types (Pick, Omit, Partial, Record)',
          'Author type-safe generic functions and reusable component prop contracts',
          'Configure tsconfig for strict null checks and zero any types'
        ],
        studyMaterials: [
          { title: 'TypeScript Official Handbook & Cheat Sheets', type: 'document', url: 'https://www.typescriptlang.org/docs/' }
        ],
        freeCourses: [
          { title: 'TypeScript Course for Beginners', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=gp5H0Vw39yw', duration: '2 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Refactor a legacy JavaScript component library to strict TypeScript',
          'Write generic API response wrappers that infer payload types automatically'
        ],
        miniProjects: [
          { title: 'Strictly Typed Form Engine', description: 'Type-safe form builder with dynamic field validation and strongly typed form state.' }
        ],
        assessment: 'TypeScript Frontend Engineering Assessment',
        recommendedActions: [
          'Enforce strict TypeScript configs across frontend projects',
          'Master generic types and conditional type inference',
          'Refactor untyped codebases to strictly typed contracts'
        ]
      },
      {
        stageNumber: 5,
        stage: 'STAGE 5: React & State Architecture',
        description: 'Master component architecture, virtual DOM, custom hooks, context API, and advanced state management in React 19.',
        targetSkills: ['React', 'JavaScript', 'TypeScript'],
        technologies: ['React 19', 'React Hooks', 'Context API', 'Zustand / Redux Toolkit', 'Custom Hooks'],
        estimatedDuration: '4 Weeks',
        learningObjectives: [
          'Master component lifecycle, hooks rules, useMemo, useCallback, and custom hooks',
          'Architect scalable client state using Context API and lightweight stores like Zustand',
          'Implement optimistic UI updates and resilient error boundaries'
        ],
        studyMaterials: [
          { title: 'React.dev Official Documentation', type: 'link', url: 'https://react.dev/' }
        ],
        freeCourses: [
          { title: 'React 18 / 19 Full Course 2025', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=bMknfKXIFA8', duration: '12 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Create reusable custom hooks: useDebounce, useWindowSize, and useEventListener',
          'Build an interactive dashboard with optimistic updates and global undo/redo state'
        ],
        miniProjects: [
          { title: 'E-Commerce Storefront UI', description: 'Complete shopping experience with cart management, faceted filtering, and persistent state.' }
        ],
        assessment: 'React Architecture & State Management Assessment',
        recommendedActions: [
          'Build reusable custom hooks encapsulating complex UI logic',
          'Implement global client state with Zustand or Context API',
          'Manage async data fetching with TanStack Query or SWR'
        ]
      },
      {
        stageNumber: 6,
        stage: 'STAGE 6: Next.js & Server-Driven Web',
        description: 'Build enterprise-grade full-stack frontend applications with Next.js 15 App Router, React Server Components (RSC), SSR, and Server Actions.',
        targetSkills: ['Next.js', 'React', 'Deployment'],
        technologies: ['Next.js 15', 'App Router', 'RSC', 'Server Actions', 'SSR/SSG/ISR', 'Route Handlers'],
        estimatedDuration: '4 Weeks',
        learningObjectives: [
          'Distinguish client and server component boundaries for optimal bundle size',
          'Implement server actions for database mutations without dedicated API routes',
          'Leverage incremental static regeneration (ISR) and streaming SSR with Suspense'
        ],
        studyMaterials: [
          { title: 'Next.js App Router Documentation', type: 'document', url: 'https://nextjs.org/docs' }
        ],
        freeCourses: [
          { title: 'Next.js 15 Complete Course with Server Components', provider: 'Vercel Learn', url: 'https://nextjs.org/learn', duration: 'Self-paced', hasCertificate: true }
        ],
        practicalExercises: [
          'Build a hybrid app that renders server components with zero client bundle overhead',
          'Implement dynamic route generation with generateStaticParams and revalidation'
        ],
        miniProjects: [
          { title: 'Modern SaaS Content Platform', description: 'Next.js 15 web platform featuring SEO optimization, markdown rendering, and server actions.' }
        ],
        assessment: 'Next.js Advanced Full Stack Architecture Assessment',
        recommendedActions: [
          'Architect Next.js 15 applications using App Router and Server Components',
          'Implement Server Actions for form handling and data mutations',
          'Optimize Core Web Vitals (LCP, FID, CLS) using Next.js Image and Font optimization'
        ]
      },
      {
        stageNumber: 7,
        stage: 'STAGE 7: UI Design Systems & Component Styling',
        description: 'Design and implement production-ready design systems using Tailwind CSS, component libraries (shadcn/ui), and Figma design handoff.',
        targetSkills: ['UI Design', 'CSS', 'Responsive Design'],
        technologies: ['Tailwind CSS v3/v4', 'shadcn/ui', 'Radix UI Primitives', 'Figma to Code', 'Design Tokens'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Translate Figma design files into pixel-perfect responsive components',
          'Compose accessible headless UI components using Radix primitives and Tailwind',
          'Manage comprehensive design systems with consistent typography, color palettes, and spacing'
        ],
        studyMaterials: [
          { title: 'Tailwind CSS Core Concepts & Best Practices', type: 'link', url: 'https://tailwindcss.com/docs' }
        ],
        freeCourses: [
          { title: 'Tailwind CSS Crash Course', provider: 'Traversy Media / YouTube', url: 'https://www.youtube.com/watch?v=dFgzv28UhCE', duration: '2 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Configure a custom theme with dark/light mode design tokens in Tailwind',
          'Convert a multi-screen Figma UI kit into reusable React/TypeScript components'
        ],
        miniProjects: [
          { title: 'Design System & Component Library', description: 'Interactive Storybook showcasing buttons, inputs, dialogs, and navigation primitives.' }
        ],
        assessment: 'UI Design Systems & Modern Styling Assessment',
        recommendedActions: [
          'Build customizable component libraries with Tailwind CSS and Radix UI primitives',
          'Ensure pixel-perfect fidelity from Figma designs to deployed React code',
          'Implement dark and light color tokens with CSS custom variables'
        ]
      },
      {
        stageNumber: 8,
        stage: 'STAGE 8: Frontend Testing & Quality Assurance',
        description: 'Ensure rock-solid UI reliability with unit testing, component testing with React Testing Library, and end-to-end testing with Playwright.',
        targetSkills: ['Frontend Testing', 'React', 'TypeScript'],
        technologies: ['Vitest', 'Jest', 'React Testing Library', 'Playwright', 'Mock Service Worker (MSW)'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Write user-centric component tests targeting accessibility roles and labels',
          'Mock network API requests reliably using Mock Service Worker (MSW)',
          'Author resilient end-to-end user journey tests across browsers with Playwright'
        ],
        studyMaterials: [
          { title: 'Testing Library Official Guiding Principles', type: 'link', url: 'https://testing-library.com/docs/guiding-principles' },
          { title: 'Playwright Fast and Reliable End-to-End Testing Guide', type: 'document', url: 'https://playwright.dev/docs/intro' }
        ],
        freeCourses: [
          { title: 'React Testing Crash Course', provider: 'freeCodeCamp / YouTube', url: 'https://www.youtube.com/watch?v=8Xwq35cPwYg', duration: '1.5 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Write unit tests for complex stateful hooks using Vitest and @testing-library/react-hooks',
          'Create an automated Playwright test suite validating authentication and checkout flows'
        ],
        miniProjects: [
          { title: 'Automated E2E Test Suite for Web App', description: 'Complete test suite running cross-browser tests in headless CI.' }
        ],
        assessment: 'Frontend Testing & Quality Assurance Assessment',
        recommendedActions: [
          'Write unit tests with Vitest and React Testing Library prioritizing accessible queries',
          'Simulate complex backend scenarios using Mock Service Worker (MSW)',
          'Automate critical user journey tests with Playwright'
        ]
      },
      {
        stageNumber: 9,
        stage: 'STAGE 9: Production Performance & Deployment',
        description: 'Optimize Core Web Vitals, code-splitting, bundle analysis, and automate continuous deployment to modern edge platforms like Vercel and Netlify.',
        targetSkills: ['Deployment', 'Accessibility', 'Next.js'],
        technologies: ['Vercel', 'Netlify', 'Web Vitals (LCP, INP, CLS)', 'Webpack / Turbopack Bundle Analyzer', 'CI/CD'],
        estimatedDuration: '2 Weeks',
        learningObjectives: [
          'Audit and optimize Core Web Vitals to achieve 95+ Lighthouse performance scores',
          'Implement route code-splitting, dynamic imports, and asset compression',
          'Deploy web applications with automated preview deployments and continuous integration'
        ],
        studyMaterials: [
          { title: 'Web.dev Core Web Vitals & Performance Optimization', type: 'document', url: 'https://web.dev/vitals/' }
        ],
        freeCourses: [
          { title: 'Deploying Modern Web Apps to Vercel & Netlify', provider: 'freeCodeCamp', url: 'https://www.freecodecamp.org/news/how-to-deploy-a-react-app-to-vercel/', duration: 'Self-paced', hasCertificate: false }
        ],
        practicalExercises: [
          'Profile a heavy web app bundle with Turbopack and reduce initial JS payload by 60%',
          'Configure automated CI/CD branch deployments with custom Lighthouse score assertions'
        ],
        miniProjects: [
          { title: 'Lighthouse 99+ Production Web Portfolio', description: 'Blazing fast, edge-cached web application with automated GitHub Actions deployment.' }
        ],
        assessment: 'Web Performance Optimization & Cloud Deployment Assessment',
        recommendedActions: [
          'Optimize Core Web Vitals (LCP, INP, CLS) using lazy loading and code splitting',
          'Analyze and eliminate bloated dependencies with bundle analysis tools',
          'Automate preview branch deployments and production releases on Vercel'
        ]
      }
    ]
  },

  'backend-developer': {
    title: 'Backend Developer',
    slug: 'backend-developer',
    category: 'Backend Engineering',
    estimatedDuration: '6-8 Months',
    description: 'Path dedicated to building high-concurrency, resilient server systems, scalable REST & GraphQL APIs, database architectures, security protocols, containerization, and cloud infrastructure.',
    requiredSkills: [
      'Programming Fundamentals', 'Node.js', 'Express', 'API Development',
      'Databases', 'ORM', 'Authentication', 'Security', 'Testing', 'Docker', 'Cloud'
    ],
    stages: [
      {
        stageNumber: 1,
        stage: 'STAGE 1: Programming Fundamentals & Systems Architecture',
        description: 'Master server-side programming, asynchronous I/O, event loops, data structures, and memory management.',
        targetSkills: ['Programming Fundamentals', 'Node.js'],
        technologies: ['Node.js Runtime', 'Event Loop', 'Worker Threads', 'Streams & Buffers', 'Data Structures'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Understand asynchronous non-blocking event-driven architectures',
          'Master streams, buffers, and memory-efficient data processing in Node.js',
          'Apply solid architectural principles and data structures to server logic'
        ],
        studyMaterials: [
          { title: 'Node.js Event Loop Architecture Guide', type: 'document', url: 'https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick' }
        ],
        freeCourses: [
          { title: 'Node.js Backend Architecture Course', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=Oe421EPjeBE', duration: '8 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Build a streaming CSV parser that reads 1GB files with constant 20MB RAM usage',
          'Write custom EventEmitter implementing backpressure handling'
        ],
        miniProjects: [
          { title: 'High-Throughput File Ingestion Engine', description: 'Stream-based file processing microservice handling chunked uploads.' }
        ],
        assessment: 'Server-Side Programming & Concurrency Assessment',
        recommendedActions: [
          'Understand the Node.js event loop phases and microtask queue execution',
          'Implement chunked stream processing for memory-efficient I/O',
          'Write modular, clean code following SOLID engineering principles'
        ]
      },
      {
        stageNumber: 2,
        stage: 'STAGE 2: Express.js & Layered Backend Architecture',
        description: 'Design robust web servers with Express.js using the Controller-Service-Repository pattern, centralized error handling, and structured logging.',
        targetSkills: ['Node.js', 'Express', 'API Development'],
        technologies: ['Express.js 5', 'Layered Architecture', 'Winston Logger', 'Centralized Error Handling', 'Zod Validation'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Structure scalable backends separating routing, business logic, and database access',
          'Create centralized error handling with custom operational error classes',
          'Enforce strict runtime request validation with schemas (Zod/Joi)'
        ],
        studyMaterials: [
          { title: 'Express.js Layered Architecture Best Practices', type: 'notes', url: 'https://github.com/goldbergyoni/nodebestpractices' }
        ],
        freeCourses: [
          { title: 'Express.js Fundamentals', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=SccSCuHhOw0', duration: '4 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Implement a global error handler capturing stack traces and sanitizing client errors',
          'Write request validation middleware with Zod that validates params, query, and body'
        ],
        miniProjects: [
          { title: 'Enterprise Modular REST Microservice', description: 'Layered backend scaffold with structured logging, timing middleware, and config management.' }
        ],
        assessment: 'Express.js & Server Architecture Assessment',
        recommendedActions: [
          'Structure applications with strict separation between Controllers, Services, and Repositories',
          'Implement centralized error handlers and operational vs programmer error classification',
          'Validate incoming API payloads with strict Zod schemas'
        ]
      },
      {
        stageNumber: 3,
        stage: 'STAGE 3: RESTful API Engineering & Integration',
        description: 'Design idempotent, stateless RESTful APIs adhering to HTTP standards, OpenAPI specifications, rate limiting, and caching.',
        targetSkills: ['API Development', 'Express'],
        technologies: ['REST Principles', 'OpenAPI 3.0 / Swagger', 'HTTP Status Codes', 'Rate Limiting', 'Redis Caching'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Design stateless RESTful endpoints adhering to RFC HTTP specifications',
          'Implement cursor-based pagination and dynamic filtering',
          'Speed up API response latency using Redis in-memory caching'
        ],
        studyMaterials: [
          { title: 'Google API Design Guide for REST Services', type: 'document', url: 'https://cloud.google.com/apis/design' }
        ],
        freeCourses: [
          { title: 'REST API Best Practices', provider: 'freeCodeCamp', url: 'https://www.freecodecamp.org/news/rest-api-design-best-practices/', duration: 'Self-paced', hasCertificate: false }
        ],
        practicalExercises: [
          'Build an API gateway with rate-limiting using token bucket algorithm in Redis',
          'Generate OpenAPI/Swagger live interactive documentation'
        ],
        miniProjects: [
          { title: 'High-Volume Public REST API Gateway', description: 'Stateless API gateway featuring caching, rate limiting, and API key authentication.' }
        ],
        assessment: 'RESTful API Engineering & Optimization Assessment',
        recommendedActions: [
          'Design stateless RESTful APIs with standardized error envelopes',
          'Implement cursor-based pagination and multi-field sorting',
          'Cache frequently accessed responses using Redis with automated cache invalidation'
        ]
      },
      {
        stageNumber: 4,
        stage: 'STAGE 4: Databases & Query Optimization',
        description: 'Master relational modeling with PostgreSQL/MySQL and document modeling with MongoDB, indexing strategies, and ACID transactions.',
        targetSkills: ['Databases', 'Programming Fundamentals'],
        technologies: ['PostgreSQL', 'MySQL', 'MongoDB', 'B-Tree Indexes', 'ACID Transactions', 'EXPLAIN ANALYZE'],
        estimatedDuration: '4 Weeks',
        learningObjectives: [
          'Design normalized 3NF schemas with constraints and foreign keys',
          'Write complex SQL queries using window functions and CTEs',
          'Optimize slow database queries using EXPLAIN ANALYZE and covering indexes'
        ],
        studyMaterials: [
          { title: 'PostgreSQL Official Documentation: Indexing and Optimization', type: 'link', url: 'https://www.postgresql.org/docs/' }
        ],
        freeCourses: [
          { title: 'PostgreSQL Full Course', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=qw--VYLpxG4', duration: '4 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Write ACID transaction blocks in PostgreSQL handling concurrent inventory deduction',
          'Benchmark query latency before and after applying composite B-Tree indexes'
        ],
        miniProjects: [
          { title: 'Financial Transaction Ledger Database', description: 'PostgreSQL schema with strict foreign keys, audit logs, and ACID transactions.' }
        ],
        assessment: 'Database Architecture & Query Optimization Assessment',
        recommendedActions: [
          'Design normalized schemas with primary/foreign key constraints',
          'Execute database transactions ensuring ACID compliance',
          'Profile and optimize slow queries using database execution plans'
        ]
      },
      {
        stageNumber: 5,
        stage: 'STAGE 5: ORMs & Type-Safe Data Modeling',
        description: 'Manage automated database migrations, type-safe queries, relations, and object mapping with Prisma and Mongoose.',
        targetSkills: ['ORM', 'Databases', 'Node.js'],
        technologies: ['Prisma ORM', 'Mongoose ODM', 'Schema Migrations', 'Type-Safe Queries', 'Lifecycle Hooks'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Manage version-controlled database schema migrations with Prisma Migrate',
          'Eliminate N+1 database queries through efficient eager loading',
          'Implement document validation, virtuals, and middleware hooks in Mongoose'
        ],
        studyMaterials: [
          { title: 'Prisma Relations and Performance Guide', type: 'document', url: 'https://www.prisma.io/docs' }
        ],
        freeCourses: [
          { title: 'Prisma ORM Crash Course', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=RebA5J-rlhU', duration: '2 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Define many-to-many relationships with custom pivot metadata in Prisma',
          'Write automated migration rollback scripts for production databases'
        ],
        miniProjects: [
          { title: 'Type-Safe SaaS Data Access Layer', description: 'Prisma-powered data repository with automated migrations and zero runtime type errors.' }
        ],
        assessment: 'ORM & Data Access Layer Architecture Assessment',
        recommendedActions: [
          'Define declarative schemas and manage database migrations using Prisma',
          'Enforce schema validation and pre-save lifecycle hooks with Mongoose',
          'Optimize N+1 query problems in ORMs using eager loading and select projection'
        ]
      },
      {
        stageNumber: 6,
        stage: 'STAGE 6: Authentication, Authorization & Security',
        description: 'Implement enterprise web security, JWT token rotation, OAuth 2.0, password hashing, RBAC, and defense against OWASP Top 10 vulnerabilities.',
        targetSkills: ['Authentication', 'Security'],
        technologies: ['JWT', 'OAuth 2.0', 'Argon2 / Bcrypt', 'RBAC Middleware', 'Helmet.js', 'CORS & CSRF'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Implement secure JWT refresh token rotation stored in HttpOnly cookies',
          'Enforce Role-Based Access Control (RBAC) across all sensitive API routes',
          'Protect servers against SQL injection, XSS, CSRF, and timing attacks'
        ],
        studyMaterials: [
          { title: 'OWASP Top 10 Web Application Security Risks', type: 'document', url: 'https://owasp.org/www-project-top-ten/' }
        ],
        freeCourses: [
          { title: 'Web Security & Authentication Masterclass', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=mbsmsi7l3r4', duration: '2.5 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Build an authentication system with password hashing using Argon2 and rate-limited login',
          'Create an RBAC middleware verifying permissions based on user claims'
        ],
        miniProjects: [
          { title: 'Zero-Trust Identity & Access Management Service', description: 'Microservice supporting multi-factor auth, session revocation, and RBAC.' }
        ],
        assessment: 'Backend Security & Authentication Engineering Assessment',
        recommendedActions: [
          'Implement secure JWT token rotation stored in HTTP-only secure cookies',
          'Integrate third-party OAuth 2.0 providers (Google, GitHub)',
          'Protect APIs with Role-Based Access Control (RBAC) middleware'
        ]
      },
      {
        stageNumber: 7,
        stage: 'STAGE 7: Automated Backend Testing',
        description: 'Achieve high test coverage and reliability with unit testing, integration testing, API contract tests, and database mocking.',
        targetSkills: ['Testing', 'Node.js', 'Express'],
        technologies: ['Jest', 'Vitest', 'Supertest', 'Postman / Newman', 'Testcontainers'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Write unit tests for business logic services using mocks and spies',
          'Conduct end-to-end API integration tests using Supertest with test databases',
          'Automate API regression tests in CI pipelines using Newman'
        ],
        studyMaterials: [
          { title: 'Jest Official Documentation: Asynchronous & Mock Testing', type: 'document', url: 'https://jestjs.io/docs' }
        ],
        freeCourses: [
          { title: 'Node.js Testing with Jest and Supertest', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=7r4xVDI2vho', duration: '1 Hour', hasCertificate: false }
        ],
        practicalExercises: [
          'Write test suites verifying edge cases in authentication and payment processing',
          'Spin up temporary test database containers during automated test execution'
        ],
        miniProjects: [
          { title: 'Full Test Coverage Backend Suite', description: 'Comprehensive integration test suite covering 100% of API endpoints and services.' }
        ],
        assessment: 'Automated Software Testing & Quality Assurance Assessment',
        recommendedActions: [
          'Write unit tests with Jest/Vitest using spies, stubs, and mock data',
          'Conduct integration tests against API endpoints using Supertest',
          'Automate Postman collections with assertions in CI/CD pipeline via Newman'
        ]
      },
      {
        stageNumber: 8,
        stage: 'STAGE 8: Containerization & DevOps Workflows',
        description: 'Package backend services into minimal Docker images, orchestrate multi-container setups with Docker Compose, and build CI/CD automation.',
        targetSkills: ['Docker', 'Testing', 'Security'],
        technologies: ['Docker', 'Multi-Stage Dockerfile', 'Docker Compose', 'GitHub Actions', 'Alpine Linux'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Write secure, lightweight multi-stage Dockerfiles for Node.js backends',
          'Orchestrate local clusters of services, databases, and caches with Docker Compose',
          'Build automated GitHub Actions workflows that run tests and build Docker images'
        ],
        studyMaterials: [
          { title: 'Docker Official Documentation: Best Practices for Node.js', type: 'document', url: 'https://docs.docker.com/' }
        ],
        freeCourses: [
          { title: 'Docker Tutorial for Beginners', provider: 'TechWorld with Nana / freeCodeCamp', url: 'https://www.youtube.com/watch?v=3c-iBn73dDE', duration: '3 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Create an optimized non-root user multi-stage Dockerfile under 90MB',
          'Write a docker-compose.yml running backend, PostgreSQL, and Redis with health checks'
        ],
        miniProjects: [
          { title: 'Production Docker Container Cluster', description: 'Multi-service backend with automated test and release CI workflow.' }
        ],
        assessment: 'Docker & CI/CD Pipeline Engineering Assessment',
        recommendedActions: [
          'Containerize applications with multi-stage Dockerfiles',
          'Orchestrate local multi-service architecture using Docker Compose',
          'Build automated test-and-lint CI pipelines using GitHub Actions'
        ]
      },
      {
        stageNumber: 9,
        stage: 'STAGE 9: Cloud Deployment & Distributed Systems',
        description: 'Deploy backend microservices to cloud environments (AWS/GCP/Render), implement message queues, background workers, and health monitoring.',
        targetSkills: ['Cloud', 'Docker', 'Security'],
        technologies: ['AWS / GCP / Render', 'Serverless Compute', 'BullMQ / RabbitMQ', 'CloudWatch / Telemetry', 'DNS & SSL'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Deploy containerized backend microservices to serverless cloud compute',
          'Offload asynchronous heavy processing to background worker queues (BullMQ)',
          'Monitor application telemetry, request latency, and automated error alerts'
        ],
        studyMaterials: [
          { title: 'Google Cloud Run Documentation', type: 'link', url: 'https://cloud.google.com/run/docs' }
        ],
        freeCourses: [
          { title: 'AWS Cloud Practitioner Essentials', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=SOTamWNgDKc', duration: '14 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Deploy an Express microservice to Google Cloud Run with managed database connection',
          'Implement a background email and report generation worker with BullMQ and Redis'
        ],
        miniProjects: [
          { title: 'Scalable Distributed Backend on Cloud', description: 'Production-ready cloud backend with background queues, SSL, and error monitoring.' }
        ],
        assessment: 'Cloud Architecture & Infrastructure Engineering Assessment',
        recommendedActions: [
          'Provision cloud resources and manage secure IAM credentials',
          'Deploy containerized web services on serverless cloud platforms',
          'Implement distributed asynchronous worker queues using Redis and BullMQ'
        ]
      }
    ]
  },

  'java-developer': {
    title: 'Java Developer',
    slug: 'java-developer',
    category: 'Enterprise Java Development',
    estimatedDuration: '6-8 Months',
    description: 'Master Java 21, Object-Oriented Design, Collections, Data Structures & Algorithms, JDBC, Spring Boot, RESTful microservices, Maven build automation, and enterprise deployment.',
    requiredSkills: [
      'Java', 'OOP', 'Collections', 'DSA', 'JDBC', 'Spring Boot',
      'REST APIs', 'SQL', 'Maven', 'Testing', 'Deployment'
    ],
    stages: [
      {
        stageNumber: 1,
        stage: 'STAGE 1: Java Foundations & OOP Principles',
        description: 'Master modern Java syntax, types, memory model, and object-oriented pillars (Encapsulation, Inheritance, Polymorphism, Abstraction).',
        targetSkills: ['Java', 'OOP'],
        technologies: ['Java 21', 'JVM Architecture', 'Garbage Collection', 'OOP Pillars', 'Exceptions'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Understand JVM internals, heap vs stack memory, and garbage collection mechanisms',
          'Implement clean OOP inheritance hierarchies, interfaces, and abstract classes',
          'Handle checked and unchecked exceptions with robust try-with-resources'
        ],
        studyMaterials: [
          { title: 'Oracle Java Official Tutorials', type: 'document', url: 'https://docs.oracle.com/javase/tutorial/' }
        ],
        freeCourses: [
          { title: 'Java Programming Course for Beginners', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=A74TOX803D0', duration: '9.5 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Build an OOP bank account management system with polymorphic account types',
          'Demonstrate try-with-resources and custom business exceptions'
        ],
        miniProjects: [
          { title: 'CLI Enterprise Inventory System in Java', description: 'Object-oriented inventory tracking system with custom exceptions.' }
        ],
        assessment: 'Java Core & Object-Oriented Architecture Assessment',
        recommendedActions: [
          'Master OOP principles in Java (Encapsulation, Inheritance, Polymorphism, Abstraction)',
          'Understand Java Virtual Machine (JVM) memory allocation and garbage collection',
          'Write idiomatic Java code with custom exceptions and try-with-resources'
        ]
      },
      {
        stageNumber: 2,
        stage: 'STAGE 2: Java Collections Framework & Generics',
        description: 'Master Lists, Sets, Maps, Queues, Iterators, and generic class/method design in the Java standard library.',
        targetSkills: ['Java', 'Collections', 'OOP'],
        technologies: ['ArrayList', 'LinkedList', 'HashMap', 'HashSet', 'PriorityQueue', 'Generics', 'Streams API'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Select optimal collection types based on algorithmic time complexity trade-offs',
          'Author type-safe generic classes, interfaces, and bounded wildcard methods',
          'Process collections declaratively using Java 8+ Streams API and Lambdas'
        ],
        studyMaterials: [
          { title: 'Java Collections Framework Overview (Oracle)', type: 'link', url: 'https://docs.oracle.com/javase/8/docs/technotes/guides/collections/overview.html' }
        ],
        freeCourses: [
          { title: 'Java Collections Framework Tutorial', provider: 'YouTube', url: 'https://www.youtube.com/watch?v=viTHc_4XfCA', duration: '2 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Implement custom generic repository interface and in-memory store',
          'Filter, map, and reduce complex entity streams with Java Streams API'
        ],
        miniProjects: [
          { title: 'In-Memory Generic Data Cache in Java', description: 'Thread-safe generic cache with TTL expiration and stream query capabilities.' }
        ],
        assessment: 'Java Collections & Streams API Assessment',
        recommendedActions: [
          'Master HashMap, ArrayList, HashSet internal implementations and hash codes',
          'Write clean functional pipelines using Java Streams and Lambda expressions',
          'Implement generic classes with upper and lower bounded wildcards'
        ]
      },
      {
        stageNumber: 3,
        stage: 'STAGE 3: Data Structures & Algorithms in Java',
        description: 'Implement core data structures (trees, graphs, heaps) and master search, sort, and dynamic programming algorithms in Java.',
        targetSkills: ['DSA', 'Java'],
        technologies: ['Binary Trees', 'Graphs', 'Heaps', 'Recursion', 'Dynamic Programming', 'Big-O'],
        estimatedDuration: '4 Weeks',
        learningObjectives: [
          'Implement Binary Search Trees, Graphs, and Hash Tables from scratch in Java',
          'Solve algorithmic problems using BFS, DFS, and Dijkstra algorithms',
          'Analyze asymptotic time and space complexity with Big-O notation'
        ],
        studyMaterials: [
          { title: 'Algorithms by Robert Sedgewick & Kevin Wayne', type: 'document', url: 'https://algs4.cs.princeton.edu/home/' }
        ],
        freeCourses: [
          { title: 'Data Structures and Algorithms in Java', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=B31LgI4Y4DQ', duration: '9 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Implement Dijkstra shortest path algorithm in Java using PriorityQueue',
          'Solve 50 LeetCode Medium problems in Java across Trees and Dynamic Programming'
        ],
        miniProjects: [
          { title: 'Algorithmic Graph Routing Engine', description: 'Java console engine calculating optimal transit routes over graph networks.' }
        ],
        assessment: 'Core Computer Science & Algorithmic Problem Solving Assessment',
        recommendedActions: [
          'Implement fundamental Data Structures & Algorithms in Java',
          'Analyze algorithmic time and space complexity using Big-O notation',
          'Practice solving LeetCode Medium problems in Trees and Graphs'
        ]
      },
      {
        stageNumber: 4,
        stage: 'STAGE 4: JDBC & Relational SQL Databases',
        description: 'Connect Java backends to relational databases (PostgreSQL/MySQL) using JDBC, PreparedStatements, connection pools, and raw SQL.',
        targetSkills: ['JDBC', 'SQL', 'Databases'],
        technologies: ['JDBC Driver', 'PreparedStatement', 'HikariCP Connection Pool', 'PostgreSQL / MySQL', 'ACID'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Execute parameterized SQL queries using JDBC PreparedStatements to prevent SQL injection',
          'Manage high-performance database connection pools using HikariCP',
          'Implement transactional commit and rollback blocks for ACID data consistency'
        ],
        studyMaterials: [
          { title: 'Oracle JDBC Basics Guide', type: 'link', url: 'https://docs.oracle.com/javase/tutorial/jdbc/basics/' }
        ],
        freeCourses: [
          { title: 'JDBC Tutorial for Beginners', provider: 'YouTube', url: 'https://www.youtube.com/watch?v=2i4t-SL1RvU', duration: '1.5 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Build a Data Access Object (DAO) pattern implementation using raw JDBC and HikariCP',
          'Write a multi-table database transaction in JDBC with manual rollback on failure'
        ],
        miniProjects: [
          { title: 'JDBC-Powered Student Enrollment DAO', description: 'High-performance database layer with connection pooling and transactions.' }
        ],
        assessment: 'JDBC & Database Data Access Assessment',
        recommendedActions: [
          'Use JDBC PreparedStatements to prevent SQL injection vulnerabilities',
          'Configure HikariCP connection pooling for low-latency database access',
          'Execute atomic multi-step database transactions with manual commit and rollback'
        ]
      },
      {
        stageNumber: 5,
        stage: 'STAGE 5: Maven & Build Automation',
        description: 'Manage project lifecycles, dependencies, plugins, and multi-module architectures using Apache Maven.',
        targetSkills: ['Maven', 'Java'],
        technologies: ['Apache Maven', 'pom.xml', 'Dependency Management', 'Build Lifecycles', 'Plugins'],
        estimatedDuration: '2 Weeks',
        learningObjectives: [
          'Configure project dependencies, scopes, and repositories in pom.xml',
          'Execute build lifecycles (clean, compile, test, package, install, deploy)',
          'Structure multi-module Maven enterprise projects'
        ],
        studyMaterials: [
          { title: 'Apache Maven Project Documentation', type: 'document', url: 'https://maven.apache.org/guides/' }
        ],
        freeCourses: [
          { title: 'Maven Crash Course for Beginners', provider: 'YouTube', url: 'https://www.youtube.com/watch?v=Xpk3b0KszfI', duration: '1 Hour', hasCertificate: false }
        ],
        practicalExercises: [
          'Set up a multi-module Maven project with core, api, and web modules',
          'Configure Maven plugins for code style validation and test reporting'
        ],
        miniProjects: [
          { title: 'Enterprise Multi-Module Maven Starter', description: 'Production-ready Maven architecture separating domain, service, and persistence.' }
        ],
        assessment: 'Maven Build Automation & Dependency Management Assessment',
        recommendedActions: [
          'Manage dependencies and transitive dependencies cleanly in pom.xml',
          'Automate code formatting and testing plugins during Maven build phases',
          'Package executable JAR and WAR artifacts for distribution'
        ]
      },
      {
        stageNumber: 6,
        stage: 'STAGE 6: Spring Boot & Dependency Injection',
        description: 'Build enterprise backend applications using Spring Boot 3, Inversion of Control (IoC), Dependency Injection, and Spring Data JPA.',
        targetSkills: ['Spring Boot', 'OOP', 'Java'],
        technologies: ['Spring Boot 3', 'Spring Core / IoC', 'Spring Data JPA', 'Hibernate', 'Profiles'],
        estimatedDuration: '4 Weeks',
        learningObjectives: [
          'Understand Spring IoC container, bean lifecycle, and @Autowired dependency injection',
          'Map entity classes to relational tables with Spring Data JPA and Hibernate',
          'Configure externalized application properties and environment profiles'
        ],
        studyMaterials: [
          { title: 'Spring Boot Official Reference Documentation', type: 'link', url: 'https://docs.spring.io/spring-boot/docs/current/reference/html/' }
        ],
        freeCourses: [
          { title: 'Spring Boot 3 Full Course', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=31KTdfRH6nY', duration: '6 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Create repository interfaces extending JpaRepository with custom derived query methods',
          'Configure multi-profile application configurations for dev, test, and prod'
        ],
        miniProjects: [
          { title: 'Spring Boot Enterprise E-Commerce Backend', description: 'Complete layered backend with Spring Data JPA and PostgreSQL.' }
        ],
        assessment: 'Spring Boot Enterprise Architecture Assessment',
        recommendedActions: [
          'Master Spring Dependency Injection and component scanning (@Service, @Repository, @Component)',
          'Leverage Spring Data JPA for declarative entity persistence',
          'Configure database migrations and environment profiles in application.yml'
        ]
      },
      {
        stageNumber: 7,
        stage: 'STAGE 7: REST APIs with Spring MVC',
        description: 'Design stateless RESTful microservices with Spring MVC, DTO mapping, Bean Validation, exception handlers, and OpenAPI/Swagger.',
        targetSkills: ['REST APIs', 'Spring Boot', 'SQL'],
        technologies: ['Spring MVC', '@RestController', 'Bean Validation (Jakarta)', '@ControllerAdvice', 'Swagger UI'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Build RESTful controllers responding with proper HTTP verbs and ResponseEntity status codes',
          'Validate request payloads with Jakarta Validation annotations (@NotNull, @Valid)',
          'Handle exceptions globally using @ControllerAdvice and custom error responses'
        ],
        studyMaterials: [
          { title: 'Building RESTful Web Services with Spring Boot Guide', type: 'document', url: 'https://spring.io/guides/gs/rest-service/' }
        ],
        freeCourses: [
          { title: 'Building REST APIs with Spring Boot', provider: 'YouTube', url: 'https://www.youtube.com/watch?v=mSgCkWpZ8vM', duration: '2 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Implement global @RestControllerAdvice handling MethodArgumentNotValidException',
          'Integrate SpringDoc OpenAPI to generate live Swagger UI documentation'
        ],
        miniProjects: [
          { title: 'Complete Spring Boot RESTful Customer Portal', description: 'Production REST API with DTO pattern, validation, pagination, and Swagger UI.' }
        ],
        assessment: 'Spring Boot REST API Engineering Assessment',
        recommendedActions: [
          'Design stateless RESTful endpoints using @RestController and ResponseEntity',
          'Enforce request validation using Jakarta Bean Validation annotations',
          'Provide centralized global error responses using @RestControllerAdvice'
        ]
      },
      {
        stageNumber: 8,
        stage: 'STAGE 8: Testing with JUnit 5 & Mockito',
        description: 'Write robust unit and integration tests for Spring Boot applications using JUnit 5, Mockito, and SpringBootTest.',
        targetSkills: ['Testing', 'Java', 'Spring Boot'],
        technologies: ['JUnit 5', 'Mockito', '@SpringBootTest', 'MockMvc', 'AssertJ'],
        estimatedDuration: '2-3 Weeks',
        learningObjectives: [
          'Write isolated unit tests mocking dependencies with Mockito (@Mock, @InjectMocks)',
          'Test REST controller endpoints without starting a full HTTP server using MockMvc',
          'Assert expected results with fluent AssertJ matchers'
        ],
        studyMaterials: [
          { title: 'JUnit 5 User Guide & Testing Framework', type: 'link', url: 'https://junit.org/junit5/docs/current/user-guide/' }
        ],
        freeCourses: [
          { title: 'JUnit 5 and Mockito Crash Course', provider: 'YouTube', url: 'https://www.youtube.com/watch?v=o5pE7L2tP88', duration: '2 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Write Mockito tests verifying service methods handle repository exceptions properly',
          'Author MockMvc integration tests verifying HTTP status codes and JSON response bodies'
        ],
        miniProjects: [
          { title: '100% Tested Spring Boot Microservice', description: 'Spring Boot application with exhaustive JUnit 5 unit and MockMvc integration tests.' }
        ],
        assessment: 'Java & Spring Boot Automated Testing Assessment',
        recommendedActions: [
          'Write unit tests using JUnit 5 lifecycle annotations and AssertJ assertions',
          'Mock database repositories and external services with Mockito',
          'Conduct integration testing with @SpringBootTest and MockMvc'
        ]
      },
      {
        stageNumber: 9,
        stage: 'STAGE 9: Containerization & Cloud Deployment',
        description: 'Containerize Spring Boot applications into optimized Docker images, configure JVM memory flags, and deploy to cloud environments.',
        targetSkills: ['Deployment', 'Spring Boot', 'Java'],
        technologies: ['Docker', 'Multi-Stage Dockerfile', 'JVM Container Flags', 'AWS / Render / GCP', 'CI/CD'],
        estimatedDuration: '2 Weeks',
        learningObjectives: [
          'Package Spring Boot JARs into minimal Docker container images using Eclipse Temurin JRE',
          'Configure JVM cgroup memory flags (-XX:+UseContainerSupport) to avoid container OOM kills',
          'Deploy containerized Java services to cloud platforms with continuous deployment'
        ],
        studyMaterials: [
          { title: 'Spring Boot Docker Official Guide', type: 'document', url: 'https://spring.io/guides/gs/spring-boot-docker/' }
        ],
        freeCourses: [
          { title: 'Deploying Spring Boot Applications with Docker', provider: 'YouTube', url: 'https://www.youtube.com/watch?v=flm_Jz6G29M', duration: '1 Hour', hasCertificate: false }
        ],
        practicalExercises: [
          'Write a multi-stage Dockerfile that builds with Maven and runs on lightweight JRE',
          'Deploy containerized Spring Boot application connected to managed cloud PostgreSQL'
        ],
        miniProjects: [
          { title: 'Production Cloud-Deployed Spring Boot Microservice', description: 'Live deployed containerized Spring Boot service with Docker and GitHub Actions.' }
        ],
        assessment: 'Java Cloud Deployment & Production Operations Assessment',
        recommendedActions: [
          'Build multi-stage Dockerfiles leveraging layered JARs for fast caching',
          'Configure JVM memory settings optimized for containerized environments',
          'Deploy production Spring Boot microservices on cloud hosting platforms'
        ]
      }
    ]
  },

  'python-developer': {
    title: 'Python Developer',
    slug: 'python-developer',
    category: 'Python Software Engineering',
    estimatedDuration: '6-8 Months',
    description: 'Master Python 3, Object-Oriented Programming, Data Structures & Algorithms, Django/FastAPI web frameworks, REST APIs, databases, automated testing with PyTest, and cloud deployment.',
    requiredSkills: [
      'Python', 'OOP', 'DSA', 'Django or Flask', 'REST APIs',
      'Databases', 'Testing', 'Deployment'
    ],
    stages: [
      {
        stageNumber: 1,
        stage: 'STAGE 1: Python Foundations & OOP Architecture',
        description: 'Master Python 3 syntax, data types, list comprehensions, generators, decorators, and object-oriented programming principles.',
        targetSkills: ['Python', 'OOP'],
        technologies: ['Python 3.12', 'OOP Pillars', 'Generators & Iterators', 'Decorators', 'Dunder Methods'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Master Python language features: comprehensions, generators, context managers, and decorators',
          'Design clean object-oriented class hierarchies with encapsulation, inheritance, and polymorphism',
          'Utilize special dunder methods (__str__, __repr__, __eq__, __len__) for idiomatic Python'
        ],
        studyMaterials: [
          { title: 'Official Python 3 Documentation & Tutorial', type: 'document', url: 'https://docs.python.org/3/tutorial/' }
        ],
        freeCourses: [
          { title: 'Scientific Computing with Python Certification', provider: 'freeCodeCamp', url: 'https://www.freecodecamp.org/learn/scientific-computing-with-python/', duration: '300 Hours', hasCertificate: true }
        ],
        practicalExercises: [
          'Create a custom caching decorator measuring execution time and logging parameters',
          'Build an OOP bank account management system with polymorphic account classes'
        ],
        miniProjects: [
          { title: 'Python CLI Financial Ledger', description: 'Object-oriented financial ledger with custom decorators and persistent data.' }
        ],
        assessment: 'Python Core & Object-Oriented Programming Assessment',
        recommendedActions: [
          'Master Python object-oriented design and dunder methods',
          'Write custom decorators, context managers, and generator pipelines',
          'Enforce PEP 8 style guidelines and type annotations with Mypy'
        ]
      },
      {
        stageNumber: 2,
        stage: 'STAGE 2: Data Structures & Algorithms in Python',
        description: 'Implement fundamental data structures and solve algorithmic problems in Python using Big-O time and space analysis.',
        targetSkills: ['DSA', 'Python'],
        technologies: ['Lists & Dicts internals', 'Trees', 'Graphs', 'Binary Search', 'Dynamic Programming', 'Big-O'],
        estimatedDuration: '4 Weeks',
        learningObjectives: [
          'Understand internal hash table mechanisms of Python dictionaries and sets',
          'Implement trees, binary heaps, and graph traversals (BFS, DFS) in Python',
          'Solve complex algorithmic challenges using recursion and dynamic programming'
        ],
        studyMaterials: [
          { title: 'Problem Solving with Algorithms and Data Structures using Python', type: 'document', url: 'https://runestone.academy/ns/books/published/pythonds/index.html' }
        ],
        freeCourses: [
          { title: 'Algorithms and Data Structures in Python', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=pkYVOmU3MgA', duration: '5 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Implement a Trie prefix tree in Python for autocomplete searching',
          'Solve 50 LeetCode Medium problems in Python focusing on dynamic programming and graphs'
        ],
        miniProjects: [
          { title: 'Fast Autocomplete Search Engine in Python', description: 'Trie-based autocomplete engine indexing dictionary words with sub-millisecond lookups.' }
        ],
        assessment: 'Core Computer Science & Algorithmic Problem Solving Assessment',
        recommendedActions: [
          'Implement fundamental Data Structures & Algorithms in Python',
          'Analyze algorithmic time and space complexity using Big-O notation',
          'Practice solving LeetCode Medium problems in Trees and Graphs'
        ]
      },
      {
        stageNumber: 3,
        stage: 'STAGE 3: Relational & Document Databases',
        description: 'Query and model relational data with PostgreSQL/SQLite and document data with MongoDB using Python database drivers.',
        targetSkills: ['Databases', 'Python'],
        technologies: ['PostgreSQL', 'SQLite', 'MongoDB', 'Psycopg3', 'PyMongo', 'SQL Queries'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Write parameterized SQL queries with Psycopg3 preventing SQL injection vulnerabilities',
          'Model relational schemas with constraints, foreign keys, and indexes',
          'Interact with document databases using PyMongo and aggregation pipelines'
        ],
        studyMaterials: [
          { title: 'Psycopg 3 Official PostgreSQL Driver Documentation', type: 'document', url: 'https://www.psycopg.org/psycopg3/docs/' }
        ],
        freeCourses: [
          { title: 'Relational Database Certification', provider: 'freeCodeCamp', url: 'https://www.freecodecamp.org/learn/relational-database/', duration: '300 Hours', hasCertificate: true }
        ],
        practicalExercises: [
          'Build a database connection manager context manager with automated connection release',
          'Execute multi-step database transactions in Python with error rollback'
        ],
        miniProjects: [
          { title: 'Database-Backed Inventory Tracker', description: 'Python application backed by PostgreSQL with transactional data integrity.' }
        ],
        assessment: 'Relational (SQL) & NoSQL Database Engineering Assessment',
        recommendedActions: [
          'Design normalized relational databases and execute ACID transactions',
          'Implement indexing strategies to optimize query execution plans',
          'Construct MongoDB aggregation pipelines for deep data insights'
        ]
      },
      {
        stageNumber: 4,
        stage: 'STAGE 4: Web Frameworks (Django / Flask / FastAPI)',
        description: 'Build production web applications using Django MVC architecture or high-performance asynchronous APIs using FastAPI and Flask.',
        targetSkills: ['Django or Flask', 'Python', 'Databases'],
        technologies: ['FastAPI / Django', 'Pydantic', 'Django ORM / SQLAlchemy', 'AsyncIO', 'Jinja2'],
        estimatedDuration: '4 Weeks',
        learningObjectives: [
          'Build layered web applications with routing, controllers, and models',
          'Enforce strict request/response data validation using Pydantic models in FastAPI',
          'Manage database migrations and object relationships using Django ORM or SQLAlchemy'
        ],
        studyMaterials: [
          { title: 'FastAPI Official Documentation & Interactive Swagger', type: 'link', url: 'https://fastapi.tiangolo.com/' },
          { title: 'Django Official Documentation: Writing Your First App', type: 'document', url: 'https://docs.djangoproject.com/en/5.0/' }
        ],
        freeCourses: [
          { title: 'FastAPI Full Course for Beginners', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=tLKKmouUAMS', duration: '6 Hours', hasCertificate: false },
          { title: 'Django Course for Beginners', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=F5mRW0jo-U4', duration: '4 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Create a FastAPI REST application with async route handlers and automatic Swagger UI',
          'Configure database migrations and relational foreign keys with SQLAlchemy/Django ORM'
        ],
        miniProjects: [
          { title: 'High-Speed Async REST API with FastAPI', description: 'Full CRUD API with Pydantic validation, dependency injection, and SQLite/Postgres.' }
        ],
        assessment: 'Python Web Frameworks & Architecture Assessment',
        recommendedActions: [
          'Build modular applications using FastAPI or Django MVC architecture',
          'Validate incoming requests and serialize responses with Pydantic models',
          'Manage database schemas and migrations with SQLAlchemy or Django ORM'
        ]
      },
      {
        stageNumber: 5,
        stage: 'STAGE 5: REST APIs & Asynchronous Python',
        description: 'Engineer high-throughput REST APIs, JWT authentication, background tasks, and asynchronous concurrency with AsyncIO.',
        targetSkills: ['REST APIs', 'Python', 'Django or Flask'],
        technologies: ['REST Principles', 'JWT Authentication', 'AsyncIO', 'Background Tasks', 'OpenAPI / Swagger'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Design stateless RESTful APIs following standard HTTP methods and status codes',
          'Implement secure user authentication with password hashing and JWT access tokens',
          'Utilize Python AsyncIO for concurrent non-blocking operations'
        ],
        studyMaterials: [
          { title: 'RESTful API Design Best Practices with Python', type: 'notes', url: 'https://restfulapi.net/' }
        ],
        freeCourses: [
          { title: 'Python AsyncIO Full Course', provider: 'YouTube', url: 'https://www.youtube.com/watch?v=t5Bo1Je9EmE', duration: '2 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Implement secure JWT authentication endpoints with OAuth2PasswordBearer in FastAPI',
          'Execute concurrent HTTP requests across multiple external APIs using aiohttp and AsyncIO'
        ],
        miniProjects: [
          { title: 'Secure Enterprise User & Auth API in Python', description: 'Stateless REST API featuring JWT authentication, role guards, and Swagger UI.' }
        ],
        assessment: 'RESTful API Design & Integration Assessment',
        recommendedActions: [
          'Build stateless RESTful APIs adhering to standard HTTP verbs and status codes',
          'Implement robust cursor-based pagination, field filtering, and searching',
          'Integrate third-party web APIs with error handling and circuit breaker patterns'
        ]
      },
      {
        stageNumber: 6,
        stage: 'STAGE 6: Automated Testing with PyTest',
        description: 'Write maintainable unit, integration, and functional test suites using PyTest, fixtures, parameterized tests, and test coverage tools.',
        targetSkills: ['Testing', 'Python'],
        technologies: ['PyTest', 'PyTest-Mock', 'Fixtures', 'Coverage.py', 'Async Tests (pytest-asyncio)'],
        estimatedDuration: '2-3 Weeks',
        learningObjectives: [
          'Write clean unit tests using PyTest assertions, fixtures, and parameterization',
          'Mock external API requests and database queries using pytest-mock',
          'Measure code coverage and assert test suite thresholds with Coverage.py'
        ],
        studyMaterials: [
          { title: 'PyTest Official Documentation: Fixtures and Parameterization', type: 'document', url: 'https://docs.pytest.org/' }
        ],
        freeCourses: [
          { title: 'PyTest Crash Course', provider: 'freeCodeCamp / YouTube', url: 'https://www.youtube.com/watch?v=byaxg00Gf9I', duration: '1.5 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Write parameterized tests testing 20 edge cases of a mathematical computation function',
          'Build an async API test suite using pytest-asyncio and TestClient'
        ],
        miniProjects: [
          { title: 'Automated PyTest Suite with 95%+ Coverage', description: 'Exhaustive unit and API test suite with automated GitHub Actions execution.' }
        ],
        assessment: 'Automated Software Testing & Quality Assurance Assessment',
        recommendedActions: [
          'Write unit tests with Jest/Vitest using spies, stubs, and mock data',
          'Conduct integration tests against API endpoints using Supertest',
          'Automate Postman collections with assertions in CI/CD pipeline via Newman'
        ]
      },
      {
        stageNumber: 7,
        stage: 'STAGE 7: Containerization & Cloud Deployment',
        description: 'Package Python applications into Docker containers with Gunicorn/Uvicorn, and deploy to cloud platforms with continuous deployment.',
        targetSkills: ['Deployment', 'Python', 'Testing'],
        technologies: ['Docker', 'Multi-Stage Dockerfile', 'Uvicorn / Gunicorn', 'Render / AWS / GCP', 'CI/CD'],
        estimatedDuration: '2 Weeks',
        learningObjectives: [
          'Containerize Python backends with multi-stage Dockerfiles and non-root users',
          'Configure production ASGI/WSGI servers (Uvicorn with worker processes)',
          'Deploy Python web applications to cloud platforms with environment secrets management'
        ],
        studyMaterials: [
          { title: 'FastAPI in Containers - Docker Deployment Guide', type: 'document', url: 'https://fastapi.tiangolo.com/deployment/docker/' }
        ],
        freeCourses: [
          { title: 'Deploying Python Web Apps to Cloud Platforms', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=M576WGiDBdQ', duration: '2 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Write a minimal Dockerfile for FastAPI using python:3.12-slim and Uvicorn',
          'Deploy a live containerized FastAPI microservice to Render or Google Cloud Run'
        ],
        miniProjects: [
          { title: 'Production Live Deployed Python Backend', description: 'Live cloud-deployed API service featuring Docker containerization and CI/CD.' }
        ],
        assessment: 'Production Web Deployment & Live System Administration Assessment',
        recommendedActions: [
          'Deploy dynamic frontend apps to Vercel with preview environments',
          'Host scalable backend APIs on Render/Railway with environment variable encryption',
          'Configure custom domains, DNS routing, and automatic SSL/TLS certification'
        ]
      }
    ]
  },

  'data-analyst': {
    title: 'Data Analyst',
    slug: 'data-analyst',
    category: 'Data Analytics & Business Intelligence',
    estimatedDuration: '6-8 Months',
    description: 'Extract business insights from data through Python (Pandas, NumPy), SQL querying, advanced Excel modeling, Power BI dashboards, applied statistics, and data cleaning.',
    requiredSkills: [
      'Python', 'SQL', 'Excel', 'Power BI', 'Statistics',
      'Data Cleaning', 'Data Visualization', 'Projects'
    ],
    stages: [
      {
        stageNumber: 1,
        stage: 'STAGE 1: Advanced Excel & Spreadsheet Modeling',
        description: 'Master lookup formulas (XLOOKUP, INDEX/MATCH), pivot tables, dynamic arrays, scenario managers, and financial/business data modeling.',
        targetSkills: ['Excel', 'Data Cleaning', 'Projects'],
        technologies: ['Excel Formulas', 'XLOOKUP / INDEX-MATCH', 'Pivot Tables & Charts', 'Power Query', 'Data Validation'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Construct complex formulas using XLOOKUP, INDEX/MATCH, and dynamic array formulas',
          'Clean, transform, and merge multi-sheet datasets using Excel Power Query',
          'Build dynamic interactive executive summaries with Pivot Tables and Slicers'
        ],
        studyMaterials: [
          { title: 'Microsoft Excel Documentation & Advanced Formulas', type: 'link', url: 'https://support.microsoft.com/en-us/excel' }
        ],
        freeCourses: [
          { title: 'Excel Course for Beginners to Advanced', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=Vl0H-qTclOg', duration: '4 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Build an automated sales commission model using dynamic arrays and XLOOKUP',
          'Import and clean 100,000 messy transaction rows using Excel Power Query'
        ],
        miniProjects: [
          { title: 'Interactive Executive Sales Dashboard in Excel', description: 'Multi-year financial and sales dashboard with automated KPI tracking and slicers.' }
        ],
        assessment: 'Advanced Excel & Business Modeling Assessment',
        recommendedActions: [
          'Master XLOOKUP, INDEX/MATCH, SUMIFS, and dynamic array formulas in Excel',
          'Automate data cleaning and reshaping workflows with Power Query',
          'Design interactive dashboards with Pivot Tables, Pivot Charts, and Slicers'
        ]
      },
      {
        stageNumber: 2,
        stage: 'STAGE 2: SQL for Data Analytics & Business Intelligence',
        description: 'Query relational databases, master multi-table JOINs, aggregations, subqueries, Common Table Expressions (CTEs), and window functions.',
        targetSkills: ['SQL', 'Databases', 'Data Cleaning'],
        technologies: ['SQL (PostgreSQL / MySQL)', 'Window Functions (RANK, DENSE_RANK)', 'CTEs', 'Subqueries', 'Aggregations'],
        estimatedDuration: '4 Weeks',
        learningObjectives: [
          'Write complex analytical SQL queries joining across multiple normalized tables',
          'Compute running totals, moving averages, and ranks using SQL Window Functions',
          'Structure multi-step data transformation logic cleanly using Common Table Expressions (WITH)'
        ],
        studyMaterials: [
          { title: 'Mode Analytics SQL Tutorial for Data Analysis', type: 'link', url: 'https://mode.com/sql-tutorial/' }
        ],
        freeCourses: [
          { title: 'SQL for Data Analysis Full Course', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=7S_tz1z_5bA', duration: '4 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Calculate month-over-month revenue growth percentage using LAG and window functions',
          'Identify top 5% highest spending customers per geographic region using DENSE_RANK'
        ],
        miniProjects: [
          { title: 'Comprehensive SQL E-Commerce Business Analysis', description: 'SQL analytics script generating churn rates, customer lifetime value, and cohort retention.' }
        ],
        assessment: 'Relational (SQL) & NoSQL Database Engineering Assessment',
        recommendedActions: [
          'Design normalized relational databases and execute ACID transactions',
          'Implement indexing strategies to optimize query execution plans',
          'Construct MongoDB aggregation pipelines for deep data insights'
        ]
      },
      {
        stageNumber: 3,
        stage: 'STAGE 3: Python for Data Analysis (Pandas & NumPy)',
        description: 'Load, filter, transform, clean, and analyze tabular datasets using Python, Pandas DataFrames, and NumPy vectorized operations.',
        targetSkills: ['Python', 'Data Cleaning', 'Projects'],
        technologies: ['Python 3', 'Pandas DataFrames', 'NumPy Arrays', 'Jupyter Notebooks', 'Vectorized Operations'],
        estimatedDuration: '4 Weeks',
        learningObjectives: [
          'Perform high-speed array computations and mathematical operations using NumPy',
          'Clean missing data, handle outliers, and manipulate datetimes with Pandas',
          'Execute group-by operations, multi-index pivots, and dataframe merges'
        ],
        studyMaterials: [
          { title: 'Python for Data Analysis by Wes McKinney', type: 'document', url: 'https://wesmckinney.com/book/' }
        ],
        freeCourses: [
          { title: 'Data Analysis with Python Certification', provider: 'freeCodeCamp', url: 'https://www.freecodecamp.org/learn/data-analysis-with-python/', duration: '300 Hours', hasCertificate: true }
        ],
        practicalExercises: [
          'Clean a dataset containing 20% missing values, incorrect formats, and duplicates in Pandas',
          'Calculate rolling 30-day volatility and correlation matrices across financial stocks'
        ],
        miniProjects: [
          { title: 'Pandas Customer Churn Analysis Pipeline', description: 'End-to-end data cleaning and exploratory analysis pipeline in a Jupyter Notebook.' }
        ],
        assessment: 'Python for Data Analysis & Pandas Competency Assessment',
        recommendedActions: [
          'Master Pandas DataFrame operations: groupby, merge, pivot_table, and apply',
          'Clean missing values, cast data types, and eliminate duplicate records',
          'Write reproducible data analysis scripts in Jupyter Notebooks'
        ]
      },
      {
        stageNumber: 4,
        stage: 'STAGE 4: Applied Statistics & Exploratory Data Analysis (EDA)',
        description: 'Apply descriptive statistics, hypothesis testing (t-tests, chi-square), correlation vs causation analysis, and probability distributions.',
        targetSkills: ['Statistics', 'Python', 'Projects'],
        technologies: ['Descriptive Statistics', 'Hypothesis Testing (p-values)', 'A/B Testing Analysis', 'SciPy', 'Statsmodels'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Summarize data distributions using mean, median, standard deviation, and IQR',
          'Perform hypothesis testing (two-sample t-test, ANOVA) to validate business decisions',
          'Analyze A/B testing experiment data to confirm statistical significance'
        ],
        studyMaterials: [
          { title: 'Practical Statistics for Data Scientists Guide', type: 'notes', url: 'https://www.oreilly.com/library/view/practical-statistics-for/9781492072935/' }
        ],
        freeCourses: [
          { title: 'Statistics for Data Science Full Course', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=xxpc-HPKN28', duration: '8 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Analyze an A/B test conversion experiment and determine p-value and confidence interval in SciPy',
          'Detect anomalies and statistical outliers using Z-score and Interquartile Range (IQR)'
        ],
        miniProjects: [
          { title: 'A/B Test Statistical Significance Report', description: 'Rigorous statistical analysis of website conversion variants with actionable insights.' }
        ],
        assessment: 'Applied Statistics & Business Hypothesis Testing Assessment',
        recommendedActions: [
          'Compute central tendencies, variances, standard deviations, and IQR',
          'Execute hypothesis tests (t-tests, chi-square) to evaluate business experiments',
          'Design A/B testing statistical analysis pipelines'
        ]
      },
      {
        stageNumber: 5,
        stage: 'STAGE 5: Data Visualization & Storytelling',
        description: 'Transform complex numbers into clear visual stories using Matplotlib, Seaborn, and interactive Plotly charts.',
        targetSkills: ['Data Visualization', 'Python', 'Projects'],
        technologies: ['Matplotlib', 'Seaborn', 'Plotly', 'Data Storytelling', 'Visual Best Practices'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Select the correct chart type (histograms, box plots, scatter, heatmaps) for different data types',
          'Design clean, accessible charts with proper color contrast and clear annotations',
          'Build interactive dashboards in Jupyter Notebooks using Plotly'
        ],
        studyMaterials: [
          { title: 'Storytelling with Data by Cole Nussbaumer Knaflic', type: 'document', url: 'https://www.storytellingwithdata.com/' }
        ],
        freeCourses: [
          { title: 'Data Visualization with Python', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=UO98lSm3aIc', duration: '3 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Create a correlation heatmap with annotations using Seaborn',
          'Build an interactive time-series line chart with range slider using Plotly'
        ],
        miniProjects: [
          { title: 'Visual Exploratory Data Analysis Story', description: 'Comprehensive report answering 5 core business questions with impactful charts.' }
        ],
        assessment: 'Data Visualization & Visual Analytics Assessment',
        recommendedActions: [
          'Build informative charts using Seaborn and Matplotlib following visual hierarchy',
          'Author interactive time-series and geographical plots with Plotly',
          'Deliver clear business insights through data storytelling'
        ]
      },
      {
        stageNumber: 6,
        stage: 'STAGE 6: Power BI & Business Intelligence Dashboards',
        description: 'Connect heterogeneous data sources, model data relationships with star schemas, write DAX formulas, and publish executive Power BI dashboards.',
        targetSkills: ['Power BI', 'Data Visualization', 'Excel'],
        technologies: ['Power BI Desktop', 'DAX (Data Analysis Expressions)', 'Star Schema Data Modeling', 'Power Query M', 'KPI Cards'],
        estimatedDuration: '4 Weeks',
        learningObjectives: [
          'Build dimensional data models (Fact and Dimension tables in Star Schema)',
          'Write custom DAX measures (CALCULATE, RELATED, ALL, Time Intelligence)',
          'Design interactive executive reports with drill-down capabilities and cross-filtering'
        ],
        studyMaterials: [
          { title: 'Microsoft Power BI Official Documentation', type: 'link', url: 'https://learn.microsoft.com/en-us/power-bi/' }
        ],
        freeCourses: [
          { title: 'Power BI Tutorial for Beginners', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=TmhQCQr_8CA', duration: '3.5 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Create a dimensional Star Schema model connecting sales facts with customer & product dimensions',
          'Write DAX measures calculating Year-to-Date (YTD) and Previous Year revenue'
        ],
        miniProjects: [
          { title: 'Executive Operations & Revenue Power BI Dashboard', description: 'Full business intelligence dashboard featuring DAX KPIs, filters, and drill-throughs.' }
        ],
        assessment: 'Power BI & Business Intelligence Architecture Assessment',
        recommendedActions: [
          'Construct dimensional Star Schema models in Power BI',
          'Write advanced DAX calculations using CALCULATE and Time Intelligence functions',
          'Publish interactive executive dashboards with drill-downs and automated KPI cards'
        ]
      },
      {
        stageNumber: 7,
        stage: 'STAGE 7: Real-World Business Analytics Capstone Projects',
        description: 'Combine all skills (SQL, Python, Excel, Power BI, Statistics) into end-to-end portfolio projects that solve real business problems.',
        targetSkills: ['Projects', 'Python', 'SQL', 'Power BI'],
        technologies: ['End-to-End Analytics', 'GitHub Portfolio', 'Business Presentation', 'Case Studies'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Translate vague business problems into structured analytics questions',
          'Execute the complete pipeline: ingestion, cleaning, analysis, visualization, and recommendations',
          'Communicate insights clearly to non-technical stakeholders and executive leadership'
        ],
        studyMaterials: [
          { title: 'Harvard Business Review: A Guide to Data-Driven Decision Making', type: 'document', url: 'https://hbr.org/' }
        ],
        freeCourses: [
          { title: 'How to Build a Data Analyst Portfolio', provider: 'YouTube', url: 'https://www.youtube.com/watch?v=x7X9w_GIm1s', duration: '1 Hour', hasCertificate: false }
        ],
        practicalExercises: [
          'Conduct cohort retention analysis identifying where customer drop-off occurs',
          'Publish a comprehensive GitHub repository documenting methodology and findings'
        ],
        miniProjects: [
          { title: 'End-to-End E-Commerce Retention & Churn Capstone', description: 'Portfolio capstone answering core business questions with SQL, Python, and Power BI.' }
        ],
        assessment: 'Data Analytics Capstone & Business Communication Assessment',
        recommendedActions: [
          'Complete an end-to-end real-world analytics project from raw data to insights',
          'Document methodology and business recommendations on GitHub',
          'Present findings in an executive slide deck with clear action items'
        ]
      }
    ]
  },

  'ai-engineer': {
    title: 'AI Engineer',
    slug: 'ai-engineer',
    category: 'Artificial Intelligence & Machine Learning',
    estimatedDuration: '6-8 Months',
    description: 'Build modern AI systems incorporating Machine Learning fundamentals, LLM APIs (Gemini, OpenAI), advanced prompt engineering, RAG pipelines, vector databases, LangChain, and autonomous agents.',
    requiredSkills: [
      'Python', 'Machine Learning Fundamentals', 'LLM APIs',
      'Prompt Engineering', 'RAG', 'Embeddings', 'Vector Databases', 'AI Frameworks'
    ],
    stages: [
      {
        stageNumber: 1,
        stage: 'STAGE 1: Python & Mathematical Foundations for AI',
        description: 'Master Python for AI, linear algebra (vectors, matrices, dot products), calculus (gradients, loss functions), and probability distributions.',
        targetSkills: ['Python', 'Machine Learning Fundamentals'],
        technologies: ['Python 3.12', 'NumPy', 'SciPy', 'Linear Algebra', 'Calculus', 'Probability'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Perform matrix operations, matrix multiplications, and vector projections in NumPy',
          'Understand gradient descent, loss functions, and optimization mathematics',
          'Model probability distributions and Bayes\' theorem for machine learning'
        ],
        studyMaterials: [
          { title: 'Mathematics for Machine Learning Free Textbook', type: 'document', url: 'https://mml-book.github.io/' }
        ],
        freeCourses: [
          { title: 'Mathematics for Machine Learning Specialization', provider: 'Imperial College / Coursera', url: 'https://www.coursera.org/specializations/mathematics-machine-learning', duration: 'Self-paced', hasCertificate: true }
        ],
        practicalExercises: [
          'Implement gradient descent optimization from scratch in pure NumPy',
          'Calculate cosine similarity between multi-dimensional vectors using NumPy dot products'
        ],
        miniProjects: [
          { title: 'Linear Regression from Scratch in NumPy', description: 'Vectorized gradient descent algorithm with learning rate scheduling.' }
        ],
        assessment: 'Mathematical Foundations for Machine Learning Assessment',
        recommendedActions: [
          'Master linear algebra matrix multiplications and vector norms in NumPy',
          'Understand gradient descent, learning rates, and convex optimization',
          'Implement core mathematical algorithms without relying on high-level ML libraries'
        ]
      },
      {
        stageNumber: 2,
        stage: 'STAGE 2: Machine Learning Fundamentals (Scikit-Learn)',
        description: 'Master supervised and unsupervised learning algorithms (Linear/Logistic Regression, Random Forests, K-Means), evaluation metrics, and cross-validation.',
        targetSkills: ['Machine Learning Fundamentals', 'Python'],
        technologies: ['Scikit-Learn', 'Classification & Regression', 'ROC-AUC / F1-Score', 'Feature Engineering', 'Hyperparameter Tuning'],
        estimatedDuration: '4 Weeks',
        learningObjectives: [
          'Train, evaluate, and tune regression and classification models with Scikit-Learn',
          'Evaluate models using Precision, Recall, F1-Score, and ROC-AUC curves',
          'Prevent data leakage through Scikit-Learn Pipelines and K-Fold cross-validation'
        ],
        studyMaterials: [
          { title: 'Scikit-Learn Official User Guide', type: 'document', url: 'https://scikit-learn.org/stable/user_guide.html' }
        ],
        freeCourses: [
          { title: 'Machine Learning Specialization by Andrew Ng', provider: 'DeepLearning.AI / Coursera', url: 'https://www.coursera.org/specializations/machine-learning-introduction', duration: 'Self-paced', hasCertificate: true }
        ],
        practicalExercises: [
          'Build an end-to-end preprocessing pipeline with standard scalers and one-hot encoders',
          'Tune Random Forest hyperparameters using GridSearchCV with 5-fold cross-validation'
        ],
        miniProjects: [
          { title: 'Predictive Customer Churn Classifier', description: 'End-to-end Scikit-Learn model pipeline with feature selection and evaluation.' }
        ],
        assessment: 'Applied Machine Learning & Model Evaluation Assessment',
        recommendedActions: [
          'Build robust preprocessing pipelines using Scikit-Learn Pipeline',
          'Evaluate models using precision, recall, confusion matrix, and ROC-AUC',
          'Perform hyperparameter tuning with GridSearchCV and cross-validation'
        ]
      },
      {
        stageNumber: 3,
        stage: 'STAGE 3: LLM APIs & Integration',
        description: 'Integrate state-of-the-art Large Language Models into applications using Google Gemini API and OpenAI API with structured outputs.',
        targetSkills: ['LLM APIs', 'Python'],
        technologies: ['Google Gemini API', 'OpenAI API (GPT-4o)', 'Function Calling / Tool Use', 'JSON Schema Output', 'Streaming'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Connect to Gemini and OpenAI APIs with official Python SDKs',
          'Enforce strict JSON schema structured outputs for zero parsing errors',
          'Implement function calling allowing models to query APIs and databases'
        ],
        studyMaterials: [
          { title: 'Google Gemini API Developer Documentation', type: 'link', url: 'https://ai.google.dev/docs' }
        ],
        freeCourses: [
          { title: 'Gemini API Course for Developers', provider: 'DeepLearning.AI', url: 'https://www.deeplearning.ai/short-courses/gemini-api/', duration: '1 Hour', hasCertificate: true }
        ],
        practicalExercises: [
          'Extract structured JSON resume entities using Gemini with strict Pydantic schemas',
          'Implement streaming chat interface with server-side error fallbacks'
        ],
        miniProjects: [
          { title: 'Multimodal AI Document Intelligence Service', description: 'API that accepts PDFs/images and returns validated structured JSON schemas.' }
        ],
        assessment: 'LLM API Integration & AI Backend Systems Assessment',
        recommendedActions: [
          'Connect Gemini API to generate structured outputs adhering to JSON schemas',
          'Implement Server-Sent Events (SSE) for streaming conversational AI responses',
          'Build defensive API wrappers with exponential backoff and fallback models'
        ]
      },
      {
        stageNumber: 4,
        stage: 'STAGE 4: Advanced Prompt Engineering & Steering',
        description: 'Design few-shot prompt architectures, chain-of-thought reasoning, persona steering, and automated prompt evaluation benchmarks.',
        targetSkills: ['Prompt Engineering', 'LLM APIs'],
        technologies: ['Few-Shot Prompting', 'Chain-of-Thought (CoT)', 'ReAct Framework', 'Prompt Evaluation Metrics', 'System Instructions'],
        estimatedDuration: '2-3 Weeks',
        learningObjectives: [
          'Formulate zero-shot, few-shot, and chain-of-thought prompt templates',
          'Mitigate hallucinations through source grounding and system boundary constraints',
          'Benchmark prompt variations quantitatively against ground-truth test datasets'
        ],
        studyMaterials: [
          { title: 'Prompt Engineering Guide (DAIR.AI)', type: 'link', url: 'https://www.promptingguide.ai/' }
        ],
        freeCourses: [
          { title: 'ChatGPT Prompt Engineering for Developers', provider: 'DeepLearning.AI', url: 'https://www.deeplearning.ai/short-courses/chatgpt-prompt-eng/', duration: '1 Hour', hasCertificate: true }
        ],
        practicalExercises: [
          'Create a chain-of-thought reasoning prompt that solves complex business logic questions',
          'Build an automated evaluation script scoring LLM responses against benchmark datasets'
        ],
        miniProjects: [
          { title: 'Automated Prompt Evaluation & Testing Suite', description: 'Python tool running regression tests on prompts against golden evaluation datasets.' }
        ],
        assessment: 'Advanced Prompt Engineering & LLM Steering Assessment',
        recommendedActions: [
          'Design few-shot and chain-of-thought prompt templates for zero hallucination',
          'Construct a Retrieval-Augmented Generation (RAG) pipeline over PDF documents',
          'Implement an autonomous tool-calling AI agent with execution feedback loop'
        ]
      },
      {
        stageNumber: 5,
        stage: 'STAGE 5: Vector Databases & Embeddings',
        description: 'Generate high-dimensional vector embeddings, perform cosine similarity searches, and index vectors in PGVector, Pinecone, and ChromaDB.',
        targetSkills: ['Vector Databases', 'Embeddings'],
        technologies: ['ChromaDB', 'PGVector', 'Pinecone', 'Embedding Models (Gemini/OpenAI)', 'HNSW Indexing'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Understand embedding models, semantic representations, and dimension sizes',
          'Index and store vector collections in local ChromaDB and cloud Pinecone',
          'Optimize vector retrieval speed using HNSW and IVFFlat index algorithms'
        ],
        studyMaterials: [
          { title: 'Pinecone Vector Database Architecture Guide', type: 'document', url: 'https://www.pinecone.io/learn/vector-database/' }
        ],
        freeCourses: [
          { title: 'Vector Databases: from Embeddings to Applications', provider: 'DeepLearning.AI', url: 'https://www.deeplearning.ai/short-courses/vector-databases-embeddings-applications/', duration: '1 Hour', hasCertificate: true }
        ],
        practicalExercises: [
          'Generate embeddings for 1,000 articles and run semantic similarity queries',
          'Configure PGVector in PostgreSQL and benchmark cosine distance query times'
        ],
        miniProjects: [
          { title: 'Semantic Research Paper Search Engine', description: 'High-speed semantic search over research papers using ChromaDB and vector embeddings.' }
        ],
        assessment: 'Vector Databases & Embedding Architecture Assessment',
        recommendedActions: [
          'Store and index high-dimensional embeddings using Vector Databases (PGVector/Chroma)',
          'Execute cosine similarity queries to power semantic search',
          'Chain vector retrieval with LLMs using LangChain and LlamaIndex'
        ]
      },
      {
        stageNumber: 6,
        stage: 'STAGE 6: Retrieval-Augmented Generation (RAG)',
        description: 'Build production RAG architectures: document ingestion, token chunking, semantic retrieval, reranking, and grounded response synthesis.',
        targetSkills: ['RAG', 'Vector Databases', 'Embeddings'],
        technologies: ['RAG Pipelines', 'Document Splitters', 'Cohere Rerank', 'Context Grounding', 'Citation Tracking'],
        estimatedDuration: '4 Weeks',
        learningObjectives: [
          'Implement intelligent document chunking with semantic overlap',
          'Integrate cross-encoder rerankers (Cohere Rerank) to improve retrieval precision',
          'Synthesize answers grounded in retrieved documents with explicit source citations'
        ],
        studyMaterials: [
          { title: 'Retrieval-Augmented Generation Architecture Whitepaper', type: 'document', url: 'https://arxiv.org/abs/2005.11401' }
        ],
        freeCourses: [
          { title: 'Building Systems with the ChatGPT API', provider: 'DeepLearning.AI', url: 'https://www.deeplearning.ai/short-courses/building-systems-with-chatgpt/', duration: '1 Hour', hasCertificate: true }
        ],
        practicalExercises: [
          'Build an end-to-end RAG pipeline querying PDF technical manuals',
          'Add a two-stage retrieval pipeline: vector search followed by Cohere reranker'
        ],
        miniProjects: [
          { title: 'Enterprise Document Q&A RAG Engine', description: 'Production RAG system over proprietary PDF documents with source citations.' }
        ],
        assessment: 'RAG Architectures & AI Agent Development Assessment',
        recommendedActions: [
          'Design few-shot and chain-of-thought prompt templates for zero hallucination',
          'Construct a Retrieval-Augmented Generation (RAG) pipeline over PDF documents',
          'Implement an autonomous tool-calling AI agent with execution feedback loop'
        ]
      },
      {
        stageNumber: 7,
        stage: 'STAGE 7: AI Orchestration Frameworks & Autonomous Agents',
        description: 'Orchestrate complex LLM workflows using LangChain and LlamaIndex, build autonomous agents with tool-calling capabilities, and evaluate outputs.',
        targetSkills: ['AI Frameworks', 'Prompt Engineering', 'Python'],
        technologies: ['LangChain (Python)', 'LlamaIndex', 'LangGraph', 'Autonomous Agents', 'Tool Calling'],
        estimatedDuration: '4 Weeks',
        learningObjectives: [
          'Build multi-step agent chains using LangChain and LangGraph state machines',
          'Equip AI agents with custom tools: web search, calculator, SQL querying',
          'Implement self-correcting loops where agents critique and refine their outputs'
        ],
        studyMaterials: [
          { title: 'LangChain Official Documentation & Tutorials', type: 'link', url: 'https://python.langchain.com/docs/' }
        ],
        freeCourses: [
          { title: 'LangChain for LLM Application Development', provider: 'DeepLearning.AI', url: 'https://www.deeplearning.ai/short-courses/langchain-for-llm-development/', duration: '1 Hour', hasCertificate: true }
        ],
        practicalExercises: [
          'Build a LangChain SQL Agent that queries databases in natural language',
          'Create a LangGraph cyclical agent that tests code outputs and fixes errors autonomously'
        ],
        miniProjects: [
          { title: 'Autonomous Multi-Tool Research Assistant', description: 'Agent capable of searching the web, executing code, and generating synthesized reports.' }
        ],
        assessment: 'AI Agent Architectures & Autonomous Systems Assessment',
        recommendedActions: [
          'Build stateful multi-agent workflows using LangGraph and LangChain',
          'Provide agents with secure sandboxed tool execution environments',
          'Implement reflection loops for autonomous code debugging and verification'
        ]
      }
    ]
  },

  'cloud-engineer': {
    title: 'Cloud Engineer',
    slug: 'cloud-engineer',
    category: 'Cloud Architecture & Infrastructure',
    estimatedDuration: '6-8 Months',
    description: 'Design and operate secure, scalable cloud systems: Linux system administration, computer networking, AWS/Azure/GCP fundamentals, Docker containers, CI/CD automation, and infrastructure monitoring.',
    requiredSkills: [
      'Linux', 'Networking', 'Cloud Fundamentals', 'AWS/Azure/GCP',
      'Docker', 'CI/CD', 'Monitoring', 'Infrastructure Basics'
    ],
    stages: [
      {
        stageNumber: 1,
        stage: 'STAGE 1: Linux Administration & Shell Scripting',
        description: 'Master Linux command-line, filesystem hierarchy, user permissions, processes, systemd services, and automated Bash scripting.',
        targetSkills: ['Linux', 'Infrastructure Basics'],
        technologies: ['Ubuntu / Debian / RHEL', 'Bash Scripting', 'systemd & journalctl', 'Permissions (chmod/chown)', 'Cron Jobs'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Navigate Linux systems, manage file permissions, and administer users',
          'Manage running processes, background daemons, and systemd services',
          'Write automated Bash scripts for system maintenance, backups, and monitoring'
        ],
        studyMaterials: [
          { title: 'Linux Journey: Free Comprehensive Linux Guide', type: 'link', url: 'https://linuxjourney.com/' }
        ],
        freeCourses: [
          { title: 'Linux for Beginners Full Course', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=sWbGOq-8Nqw', duration: '5 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Write a Bash script that automates server backups with compression and rotation',
          'Create and enable a custom systemd background service with auto-restart'
        ],
        miniProjects: [
          { title: 'Automated Linux Server Provisioning Script', description: 'Bash script that hardens an Ubuntu server, configures firewall, and installs runtime packages.' }
        ],
        assessment: 'Linux System Administration & Shell Scripting Assessment',
        recommendedActions: [
          'Master Linux terminal commands, pipes, and text manipulation tools (grep, awk, sed)',
          'Configure systemd service unit files and manage server background daemons',
          'Author robust Bash automation scripts with error traps and logging'
        ]
      },
      {
        stageNumber: 2,
        stage: 'STAGE 2: Computer Networking & Security Fundamentals',
        description: 'Understand TCP/IP, DNS resolution, subnetting (CIDR), routing, firewalls (iptables/UFW), SSL/TLS certificates, and VPNs.',
        targetSkills: ['Networking', 'Security', 'Infrastructure Basics'],
        technologies: ['TCP/IP Stack', 'DNS Records (A, CNAME, MX)', 'Subnetting & CIDR', 'UFW / iptables', 'SSH & SSL/TLS'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Understand OSI and TCP/IP network model layers, handshakes, and ports',
          'Calculate IP subnet ranges, netmasks, and default gateways using CIDR notation',
          'Configure secure SSH key-based authentication, firewalls, and Let\'s Encrypt SSL'
        ],
        studyMaterials: [
          { title: 'Cloudflare Learning Center: How Does the Internet Work?', type: 'document', url: 'https://www.cloudflare.com/learning/' }
        ],
        freeCourses: [
          { title: 'Computer Networking Full Course', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=IPvYjXCsTg8', duration: '5 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Configure UFW firewall allowing only SSH, HTTP, and HTTPS ports',
          'Troubleshoot network connectivity using ping, traceroute, netstat, and curl'
        ],
        miniProjects: [
          { title: 'Hardened Nginx Reverse Proxy Server', description: 'Secure reverse proxy with Let\'s Encrypt SSL, rate limiting, and custom headers.' }
        ],
        assessment: 'Computer Networking & Cloud Security Assessment',
        recommendedActions: [
          'Understand TCP three-way handshake, DNS propagation, and HTTP/HTTPS protocols',
          'Calculate IPv4 subnets and CIDR blocks for private cloud VPC networks',
          'Harden Linux network security with UFW firewalls and SSH key authentication'
        ]
      },
      {
        stageNumber: 3,
        stage: 'STAGE 3: Cloud Fundamentals & Core Services',
        description: 'Understand cloud service models (IaaS, PaaS, SaaS), Virtual Private Clouds (VPC), compute instances, object storage, and IAM.',
        targetSkills: ['Cloud Fundamentals', 'AWS/Azure/GCP'],
        technologies: ['AWS / Azure / GCP', 'Compute Instances (EC2 / Compute Engine)', 'Object Storage (S3 / Cloud Storage)', 'IAM Policies', 'VPCs'],
        estimatedDuration: '4 Weeks',
        learningObjectives: [
          'Design Virtual Private Clouds (VPC) with public and private subnets',
          'Launch and configure cloud virtual machines with security groups and keypairs',
          'Enforce least-privilege access using Identity and Access Management (IAM) policies'
        ],
        studyMaterials: [
          { title: 'AWS Well-Architected Framework Whitepaper', type: 'document', url: 'https://aws.amazon.com/architecture/well-architected/' }
        ],
        freeCourses: [
          { title: 'AWS Certified Cloud Practitioner Full Course', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=SOTamWNgDKc', duration: '14 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Create an isolated VPC with public and private subnets, NAT gateway, and route tables',
          'Configure private S3 bucket storage with lifecycle rules and signed URLs'
        ],
        miniProjects: [
          { title: 'Highly Available Two-Tier Cloud Infrastructure', description: 'Web instances in public subnets with database servers in private subnets behind a load balancer.' }
        ],
        assessment: 'Cloud Architecture & Infrastructure Engineering Assessment',
        recommendedActions: [
          'Provision cloud resources and manage secure IAM credentials',
          'Deploy containerized web services on serverless cloud platforms',
          'Configure private cloud storage buckets with presigned URLs for user uploads'
        ]
      },
      {
        stageNumber: 4,
        stage: 'STAGE 4: Containerization with Docker',
        description: 'Containerize microservices, build lightweight multi-stage Docker images, manage container volumes, and orchestrate with Docker Compose.',
        targetSkills: ['Docker', 'Infrastructure Basics'],
        technologies: ['Docker Engine', 'Multi-Stage Builds', 'Docker Compose', 'Docker Networking', 'Container Security'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Author optimized multi-stage Dockerfiles adhering to container security best practices',
          'Manage persistent data volumes and bind mounts across container lifecycles',
          'Orchestrate multi-container applications with isolated bridge networks'
        ],
        studyMaterials: [
          { title: 'Docker Official Documentation & Guides', type: 'link', url: 'https://docs.docker.com/' }
        ],
        freeCourses: [
          { title: 'Docker Tutorial for Beginners', provider: 'TechWorld with Nana / freeCodeCamp', url: 'https://www.youtube.com/watch?v=3c-iBn73dDE', duration: '3 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Optimize a Dockerfile reducing layer count and file footprint by 75%',
          'Orchestrate a web app, database, and Redis cache with health checks in docker-compose'
        ],
        miniProjects: [
          { title: 'Multi-Tier Containerized Application Stack', description: 'Production-ready dockerized microservices stack with automated restart policies.' }
        ],
        assessment: 'Docker & CI/CD Pipeline Engineering Assessment',
        recommendedActions: [
          'Containerize applications with multi-stage Dockerfiles',
          'Orchestrate local multi-service architecture using Docker Compose',
          'Build automated test-and-lint CI pipelines using GitHub Actions'
        ]
      },
      {
        stageNumber: 5,
        stage: 'STAGE 5: Continuous Integration & Deployment (CI/CD)',
        description: 'Automate build, test, container packaging, and cloud deployment pipelines using GitHub Actions, automated secrets, and release tagging.',
        targetSkills: ['CI/CD', 'AWS/Azure/GCP', 'Docker'],
        technologies: ['GitHub Actions', 'CI/CD Workflows', 'Automated Testing Pipelines', 'Docker Registry / ECR', 'Automated Deployments'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Design automated GitHub Actions pipelines that run tests and build Docker containers',
          'Push versioned container images to container registries (Docker Hub / AWS ECR)',
          'Automate zero-downtime rolling deployments to cloud platforms upon main branch push'
        ],
        studyMaterials: [
          { title: 'GitHub Actions Documentation: Workflow Syntax', type: 'document', url: 'https://docs.github.com/en/actions' }
        ],
        freeCourses: [
          { title: 'GitHub Actions Full Course', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=R8_veQiYBjI', duration: '2 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Create a GitHub Actions workflow that executes linting, unit tests, and builds Docker images',
          'Set up automated deployment to cloud instances using SSH keys stored in GitHub Secrets'
        ],
        miniProjects: [
          { title: 'Production Zero-Click CI/CD Deployment Pipeline', description: 'Continuous deployment pipeline triggered by git tag pushing releases to cloud.' }
        ],
        assessment: 'CI/CD Automation & Release Engineering Assessment',
        recommendedActions: [
          'Build automated test-and-lint CI pipelines using GitHub Actions',
          'Automate container image builds and pushes to cloud registries',
          'Implement zero-downtime rolling deployment strategies'
        ]
      },
      {
        stageNumber: 6,
        stage: 'STAGE 6: Infrastructure as Code (Terraform Basics)',
        description: 'Automate cloud infrastructure provisioning declaratively using Terraform, state management, variables, and reusable modules.',
        targetSkills: ['Infrastructure Basics', 'Cloud Fundamentals', 'AWS/Azure/GCP'],
        technologies: ['Terraform (HCL)', 'State Management', 'Terraform Modules', 'Variables & Outputs', 'Declarative Cloud'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Write declarative infrastructure code using HashiCorp Configuration Language (HCL)',
          'Manage Terraform remote state files with locking in cloud storage',
          'Provision VPCs, compute instances, and storage buckets reproducibly'
        ],
        studyMaterials: [
          { title: 'HashiCorp Terraform Documentation & Tutorials', type: 'link', url: 'https://developer.hashicorp.com/terraform/docs' }
        ],
        freeCourses: [
          { title: 'Terraform Course for Beginners', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=SLB_c_ayRMo', duration: '2.5 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Write a Terraform configuration provisioning an S3 bucket and EC2 instance',
          'Refactor infrastructure code into reusable Terraform modules with input variables'
        ],
        miniProjects: [
          { title: 'Automated Cloud VPC Infrastructure in Terraform', description: 'Declarative code creating multi-tier VPC, subnets, and security groups in minutes.' }
        ],
        assessment: 'Infrastructure as Code (IaC) Architecture Assessment',
        recommendedActions: [
          'Write modular Terraform configurations adhering to DRY principles',
          'Configure remote state storage with S3 and DynamoDB state locking',
          'Execute terraform plan and terraform apply safely in CI pipelines'
        ]
      },
      {
        stageNumber: 7,
        stage: 'STAGE 7: Cloud Monitoring, Logging & Telemetry',
        description: 'Monitor cloud infrastructure health, aggregate centralized logs, set up Prometheus/Grafana or CloudWatch metrics, and configure alerts.',
        targetSkills: ['Monitoring', 'Cloud Fundamentals'],
        technologies: ['Prometheus', 'Grafana', 'AWS CloudWatch / GCP Cloud Monitoring', 'Log Aggregation', 'Alerting'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Collect and visualize infrastructure metrics (CPU, Memory, Disk, Network I/O)',
          'Centralize and query application log streams to debug production incidents',
          'Configure automated notification alerts for threshold spikes and service outages'
        ],
        studyMaterials: [
          { title: 'Prometheus & Grafana Monitoring Guide', type: 'document', url: 'https://prometheus.io/docs/introduction/overview/' }
        ],
        freeCourses: [
          { title: 'Monitoring and Observability Course', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=9TyxpyQhPdU', duration: '2 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Set up a Prometheus agent scraping metrics from a Node.js/Python server',
          'Build an interactive Grafana dashboard displaying real-time system performance'
        ],
        miniProjects: [
          { title: 'Comprehensive Infrastructure Observability Stack', description: 'Prometheus and Grafana monitoring stack with automated alerts for high CPU and memory.' }
        ],
        assessment: 'Cloud Monitoring, Logging & Observability Assessment',
        recommendedActions: [
          'Configure Prometheus and Grafana dashboards for full system observability',
          'Aggregate centralized logs with structured query capabilities',
          'Set up automated alerting for CPU, memory, and error rate anomalies'
        ]
      }
    ]
  },

  'ui-ux-designer': {
    title: 'UI/UX Designer',
    slug: 'ui-ux-designer',
    category: 'Product Design & User Experience',
    estimatedDuration: '6-8 Months',
    description: 'Master human-computer interaction, user research, wireframing, high-fidelity Figma UI design, interactive prototyping, design systems, and usability testing.',
    requiredSkills: [
      'Design Principles', 'Figma', 'Wireframes', 'Prototyping',
      'User Research', 'Design Systems', 'Usability Testing'
    ],
    stages: [
      {
        stageNumber: 1,
        stage: 'STAGE 1: UI/UX Design Fundamentals & Human Factors',
        description: 'Master visual hierarchy, typography, color theory, Gestalt principles, mental models, and human-computer interaction heuristics.',
        targetSkills: ['Design Principles', 'User Research'],
        technologies: ['Gestalt Principles', 'Color Theory & Palettes', 'Typography Scales', 'Visual Hierarchy', 'Nielsen Norman Heuristics'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Apply Gestalt principles of proximity, similarity, and closure to user interfaces',
          'Design accessible color palettes and typographic scales with clear contrast',
          'Evaluate digital interfaces against Nielsen Norman 10 Usability Heuristics'
        ],
        studyMaterials: [
          { title: 'Nielsen Norman Group UX Articles & Heuristics', type: 'link', url: 'https://www.nngroup.com/articles/ten-usability-heuristics/' }
        ],
        freeCourses: [
          { title: 'UI / UX Design Tutorial for Beginners', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=c9Wg6Cb_YlU', duration: '2 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Audit an existing website and document usability heuristic violations with recommendations',
          'Create a 5-step harmonious typographic scale and accessible 60-30-10 color scheme'
        ],
        miniProjects: [
          { title: 'Heuristic Usability Evaluation Report', description: 'Comprehensive design audit of an e-commerce platform identifying usability friction.' }
        ],
        assessment: 'UI/UX Design Principles & Visual Hierarchy Assessment',
        recommendedActions: [
          'Master typography scale ratios, line heights, and visual hierarchy',
          'Apply the 60-30-10 color rule and verify WCAG AA color contrast compliance',
          'Conduct heuristic usability audits using Nielsen Norman evaluation methods'
        ]
      },
      {
        stageNumber: 2,
        stage: 'STAGE 2: User Research & Empathy Mapping',
        description: 'Conduct qualitative user interviews, surveys, empathy mapping, user personas, journey mapping, and problem statement synthesis.',
        targetSkills: ['User Research', 'Usability Testing'],
        technologies: ['User Personas', 'Customer Journey Maps', 'Empathy Maps', 'User Interviews', 'Competitive Analysis'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Conduct semi-structured user interviews to uncover core user frustrations and motivations',
          'Synthesize research into actionable User Personas and Empathy Maps',
          'Map end-to-end Customer Journey Maps identifying key opportunity areas'
        ],
        studyMaterials: [
          { title: 'Interaction Design Foundation: User Research Methods', type: 'document', url: 'https://www.interaction-design.org/literature' }
        ],
        freeCourses: [
          { title: 'User Experience Research and Design', provider: 'University of Michigan / Coursera', url: 'https://www.coursera.org/specializations/michiganux', duration: 'Self-paced', hasCertificate: true }
        ],
        practicalExercises: [
          'Conduct 3 user interviews and synthesize insights into an Affinity Diagram',
          'Build an end-to-end Customer Journey Map for an online booking workflow'
        ],
        miniProjects: [
          { title: 'Comprehensive User Research Case Study', description: 'Documented user discovery phase with personas, journey maps, and problem statements.' }
        ],
        assessment: 'User Research & Customer Journey Mapping Assessment',
        recommendedActions: [
          'Conduct qualitative user interviews and create empathy maps',
          'Develop validated user personas and customer journey maps',
          'Frame actionable problem statements using How Might We (HMW) frameworks'
        ]
      },
      {
        stageNumber: 3,
        stage: 'STAGE 3: Information Architecture & Wireframing',
        description: 'Structure intuitive site navigation, user flows, content hierarchies, and build low-fidelity wireframes in Figma.',
        targetSkills: ['Wireframes', 'Design Principles', 'Figma'],
        technologies: ['Information Architecture', 'User Flows', 'Card Sorting', 'Low-Fidelity Wireframes', 'Figma'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Organize content hierarchies and navigation schemas through card sorting exercises',
          'Map complex multi-path user flows and state transitions',
          'Sketch and build low-fidelity wireframes in Figma focusing purely on structure and flow'
        ],
        studyMaterials: [
          { title: 'Information Architecture for the Web and Beyond', type: 'document', url: 'https://www.oreilly.com/library/view/information-architecture-4th/9781491913529/' }
        ],
        freeCourses: [
          { title: 'Wireframing in Figma Full Course', provider: 'YouTube', url: 'https://www.youtube.com/watch?v=JwSX4lO_m5U', duration: '1.5 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Map a complete user onboarding flow with error branches and confirmation paths',
          'Build low-fidelity wireframes for a 5-screen mobile application in Figma'
        ],
        miniProjects: [
          { title: 'Mobile App Wireframe & User Flow Blueprint', description: 'Low-fidelity wireframe set detailing all user states, transitions, and system errors.' }
        ],
        assessment: 'Information Architecture & Wireframing Assessment',
        recommendedActions: [
          'Design intuitive user flows and information architecture sitemaps',
          'Rapidly iterate low-fidelity wireframes without distraction from color or styling',
          'Validate navigation hierarchy through open and closed card sorting'
        ]
      },
      {
        stageNumber: 4,
        stage: 'STAGE 4: Figma Mastery & High-Fidelity UI Design',
        description: 'Master Figma tools: Auto Layout, component variants, interactive properties, nested frames, and pixel-perfect high-fidelity interface design.',
        targetSkills: ['Figma', 'Design Principles'],
        technologies: ['Figma Auto Layout 5', 'Component Variants', 'Component Properties', 'Variables & Tokens', 'Styles'],
        estimatedDuration: '4 Weeks',
        learningObjectives: [
          'Master responsive component construction with Figma Auto Layout and constraints',
          'Build atomic components with variant properties (size, state, icon presence)',
          'Create high-fidelity pixel-perfect desktop and mobile user interfaces'
        ],
        studyMaterials: [
          { title: 'Figma Official Learn Design Curriculum', type: 'link', url: 'https://help.figma.com/hc/en-us/categories/360002051613' }
        ],
        freeCourses: [
          { title: 'Figma Full Course - UI Design Tutorial', provider: 'freeCodeCamp', url: 'https://www.youtube.com/watch?v=jwCmIBJ8Jtc', duration: '4 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Build a fully responsive card component with Auto Layout and 6 interactive variants',
          'Design high-fidelity screens for an entire web application using Figma components'
        ],
        miniProjects: [
          { title: 'Pixel-Perfect SaaS Dashboard in Figma', description: 'High-fidelity multi-screen desktop SaaS application UI with complete component library.' }
        ],
        assessment: 'Figma Advanced UI Design Competency Assessment',
        recommendedActions: [
          'Master Figma Auto Layout (hug, fill, fixed) and responsive constraints',
          'Construct reusable atomic components with boolean, text, and instance swap properties',
          'Design pixel-perfect high-fidelity web and mobile layouts'
        ]
      },
      {
        stageNumber: 5,
        stage: 'STAGE 5: Interactive Prototyping & Micro-Interactions',
        description: 'Bring designs to life with smart animations, interactive component states, variable-driven logic, and realistic user testing prototypes.',
        targetSkills: ['Prototyping', 'Figma'],
        technologies: ['Figma Smart Animate', 'Interactive Components', 'Variables & Conditions', 'Micro-Interactions', 'Device Mockups'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Create smooth transitions, slide-overs, and modals with Smart Animate',
          'Leverage Figma variables and conditional logic to build dynamic prototype state',
          'Design delightful micro-interactions for hover, click, and loading states'
        ],
        studyMaterials: [
          { title: 'Figma Prototyping & Smart Animate Guide', type: 'document', url: 'https://help.figma.com/hc/en-us/sections/360006742834-Prototyping' }
        ],
        freeCourses: [
          { title: 'Advanced Prototyping in Figma Tutorial', provider: 'YouTube', url: 'https://www.youtube.com/watch?v=0kF_wY1hY5s', duration: '2 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Build an interactive prototype with working cart incrementation using Figma variables',
          'Design an animated onboarding carousel with smart transitions'
        ],
        miniProjects: [
          { title: 'Fully Functional Mobile App Prototype', description: 'Interactive prototype with working input states, checkout calculations, and micro-interactions.' }
        ],
        assessment: 'Interactive Prototyping & Micro-Interactions Assessment',
        recommendedActions: [
          'Build dynamic interactive prototypes using Figma Smart Animate',
          'Incorporate conditional logic and variables for realistic prototype state',
          'Design micro-interactions providing immediate tactile visual feedback'
        ]
      },
      {
        stageNumber: 6,
        stage: 'STAGE 6: Design Systems & Component Libraries',
        description: 'Architect scalable design systems: color tokens, typography scales, spacing grids, icons, documentation, and design-to-development handoff.',
        targetSkills: ['Design Systems', 'Figma', 'Design Principles'],
        technologies: ['Design Tokens', 'Atomic Design Methodology', 'Design System Documentation', 'Dev Mode in Figma', 'Component Specs'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Organize design systems using Atomic Design principles (Atoms, Molecules, Organisms)',
          'Define design tokens for colors, typography, elevations, and corner radiuses',
          'Annotate components with developer specs, redlines, and states in Figma Dev Mode'
        ],
        studyMaterials: [
          { title: 'Atomic Design by Brad Frost', type: 'document', url: 'https://atomicdesign.bradfrost.com/' }
        ],
        freeCourses: [
          { title: 'Building a Design System in Figma', provider: 'YouTube', url: 'https://www.youtube.com/watch?v=kYCOwI2iZlU', duration: '3 Hours', hasCertificate: false }
        ],
        practicalExercises: [
          'Build a comprehensive token library supporting instant dark and light mode switching',
          'Document component guidelines, dos and don\'ts, and accessibility requirements'
        ],
        miniProjects: [
          { title: 'Enterprise Multi-Brand Design System in Figma', description: 'Complete design system containing 40+ atomic components and comprehensive token guides.' }
        ],
        assessment: 'Design Systems Architecture & Handoff Assessment',
        recommendedActions: [
          'Construct atomic component libraries following Atomic Design principles',
          'Define multi-tier design tokens for seamless developer implementation',
          'Prepare developer-ready design specs in Figma Dev Mode with redlines and assets'
        ]
      },
      {
        stageNumber: 7,
        stage: 'STAGE 7: Usability Testing & Iterative Design',
        description: 'Conduct moderated and unmoderated usability tests, measure task completion rates, analyze SUS scores, and iterate based on data.',
        targetSkills: ['Usability Testing', 'User Research', 'Design Principles'],
        technologies: ['Moderated Usability Testing', 'System Usability Scale (SUS)', 'Task Completion Rates', 'Maze / Lookback', 'Iterative Design'],
        estimatedDuration: '3 Weeks',
        learningObjectives: [
          'Write unbiased usability test scripts with realistic scenario-based tasks',
          'Calculate usability metrics: Task Completion Rate, Time on Task, and SUS score',
          'Translate user test friction into prioritized design iterations'
        ],
        studyMaterials: [
          { title: 'Rocket Surgery Made Easy by Steve Krug', type: 'document', url: 'https://sensible.com/rocket-surgery-made-easy/' }
        ],
        freeCourses: [
          { title: 'Conducting Usability Testing Course', provider: 'freeCodeCamp / YouTube', url: 'https://www.youtube.com/watch?v=0kF_wY1hY5s', duration: '1 Hour', hasCertificate: false }
        ],
        practicalExercises: [
          'Conduct 5 recorded usability tests on your interactive prototype and log friction points',
          'Calculate System Usability Scale (SUS) benchmark score from survey responses'
        ],
        miniProjects: [
          { title: 'Complete End-to-End UX Case Study Portfolio', description: 'Comprehensive design case study from research to tested prototype with validated metrics.' }
        ],
        assessment: 'Usability Testing & Design Portfolio Assessment',
        recommendedActions: [
          'Author scenario-based usability test scripts without leading questions',
          'Measure quantitative usability metrics (SUS score, task completion time)',
          'Iterate designs based on direct user observations and feedback'
        ]
      }
    ]
  }
};

// Map role aliases to canonical keys
const ROLE_ALIASES = {
  'full stack developer': 'full-stack-developer',
  'full stack web developer': 'full-stack-developer',
  'full stack web engineering': 'full-stack-developer',
  'fullstack developer': 'full-stack-developer',
  'frontend developer': 'frontend-developer',
  'front end developer': 'frontend-developer',
  'backend developer': 'backend-developer',
  'back end developer': 'backend-developer',
  'java developer': 'java-developer',
  'python developer': 'python-developer',
  'data analyst': 'data-analyst',
  'ai engineer': 'ai-engineer',
  'ai & machine learning specialist': 'ai-engineer',
  'ai specialist': 'ai-engineer',
  'machine learning engineer': 'ai-engineer',
  'cloud engineer': 'cloud-engineer',
  'devops engineer': 'cloud-engineer',
  'ui/ux designer': 'ui-ux-designer',
  'ui ux designer': 'ui-ux-designer',
  'ui designer': 'ui-ux-designer',
  'ux designer': 'ui-ux-designer'
};

const getRoleKey = (roleName = '') => {
  const norm = (roleName || '').toLowerCase().trim();
  if (ROLE_ALIASES[norm]) return ROLE_ALIASES[norm];
  for (const [alias, key] of Object.entries(ROLE_ALIASES)) {
    if (norm.includes(alias) || alias.includes(norm)) return key;
  }
  return 'full-stack-developer';
};

/**
 * Normalizes skill strings for reliable matching (e.g. "React.js" -> "react")
 */
const normalizeSkillString = (str = '') => {
  return str
    .toLowerCase()
    .replace(/\.js\b/g, '')
    .replace(/[^a-z0-9]/g, '');
};

/**
 * Returns structured role roadmap, merging with database custom published roadmaps if available
 */
const getRoleRoadmap = async (roleName = 'Full Stack Developer') => {
  const roleKey = getRoleKey(roleName);
  const canonical = CANONICAL_ROADMAPS[roleKey] || CANONICAL_ROADMAPS['full-stack-developer'];

  // Check if admin has published a customized roadmap for this slug/role
  let customRoadmap = null;
  try {
    if (mongoose.connection.readyState === 1) {
      customRoadmap = await Roadmap.findOne({
        slug: { $in: [canonical.slug, roleKey] },
        status: 'published'
      }).lean();
    } else {
      const { fallbackRoadmaps } = require('./fallbackStore');
      customRoadmap = (fallbackRoadmaps || []).find(
        (r) => (r.slug === canonical.slug || r.slug === roleKey) && r.status === 'published'
      );
    }
  } catch (err) {
    console.warn('Could not query custom roadmap from DB:', err.message);
  }

  // If custom roadmap exists and has custom stages, merge or use them
  if (customRoadmap && Array.isArray(customRoadmap.stages) && customRoadmap.stages.length > 0) {
    return {
      ...canonical,
      ...customRoadmap,
      stages: customRoadmap.stages
    };
  }

  return canonical;
};

/**
 * Calculates dynamic skill recommendations based on student's current skill profile and roadmap
 */
const calculateRoleRecommendations = (roadmap, studentSkills = [], studentProgress = {}) => {
  const demonstratedSkillMap = new Map();
  const allStudentSkillNames = [];

  studentSkills.forEach((s) => {
    const rawName = s.skillName || s.name || s.title || (typeof s === 'string' ? s : '');
    const norm = normalizeSkillString(rawName);
    const status = (s.status || 'claimed').toLowerCase();
    const score = s.score || (status === 'verified' ? 95 : status === 'assessed' ? 85 : 70);
    allStudentSkillNames.push(rawName);
    demonstratedSkillMap.set(norm, {
      rawName,
      status,
      score,
      isVerified: status === 'verified' || status === 'assessed'
    });
  });

  const requiredSkills = roadmap.requiredSkills || [];
  const masteredSkills = [];
  const missingSkills = [];

  requiredSkills.forEach((reqSkill) => {
    const norm = normalizeSkillString(reqSkill);
    if (demonstratedSkillMap.has(norm)) {
      const found = demonstratedSkillMap.get(norm);
      masteredSkills.push({
        skill: reqSkill,
        status: found.status,
        score: found.score,
        verified: found.isVerified
      });
    } else {
      missingSkills.push({
        skill: reqSkill,
        priority: 'High'
      });
    }
  });

  // Calculate readiness %
  const totalReq = requiredSkills.length || 1;
  const verifiedCount = masteredSkills.filter((s) => s.verified).length;
  const claimedCount = masteredSkills.length - verifiedCount;
  const rawScore = (verifiedCount * 1.0 + claimedCount * 0.6) / totalReq;
  const readinessPercentage = Math.min(100, Math.round(rawScore * 100));

  // Determine stage completion and next recommended skill
  let nextRecommendedSkill = null;
  let firstIncompleteStageFound = false;

  const roleProgress = studentProgress[roadmap.slug] || {};

  const stagesWithStatus = (roadmap.stages || []).map((stage, idx) => {
    const stageId = `stage_${stage.stageNumber || idx + 1}`;
    const stageProgress = roleProgress[stageId] || {};

    const stageSkills = stage.targetSkills || [];
    const stageRequiredNorms = stageSkills.map(normalizeSkillString);
    const verifiedInStage = stageRequiredNorms.filter((n) => {
      const match = demonstratedSkillMap.get(n);
      return match && match.isVerified;
    });

    const isStageManuallyCompleted = stageProgress.completed === true;
    const isStageSkillsComplete = stageRequiredNorms.length > 0 && verifiedInStage.length === stageRequiredNorms.length;
    const isCompleted = isStageManuallyCompleted || isStageSkillsComplete;

    let completionStatus = 'pending';
    if (isCompleted) {
      completionStatus = 'completed';
    } else if (stageProgress.inProgress || verifiedInStage.length > 0) {
      completionStatus = 'in_progress';
    }

    // Determine missing skills inside this stage to recommend the next relevant skill
    if (!isCompleted && !firstIncompleteStageFound) {
      const missingInThisStage = stageSkills.filter((sk) => !demonstratedSkillMap.has(normalizeSkillString(sk)));
      if (missingInThisStage.length > 0) {
        nextRecommendedSkill = {
          skill: missingInThisStage[0],
          stageNumber: stage.stageNumber,
          stageTitle: stage.stage
        };
        firstIncompleteStageFound = true;
        if (completionStatus === 'pending') completionStatus = 'in_progress';
      }
    }

    const completedSteps = stageProgress.completedSteps || [];

    return {
      ...stage,
      completionStatus,
      isCompleted,
      completedSteps,
      verifiedSkillsCount: verifiedInStage.length,
      totalSkillsCount: stageSkills.length
    };
  });

  // Fallback for next skill if all stages were marked complete or empty
  if (!nextRecommendedSkill && missingSkills.length > 0) {
    nextRecommendedSkill = {
      skill: missingSkills[0].skill,
      stageNumber: 1,
      stageTitle: stagesWithStatus[0]?.stage || 'Recommended Skill'
    };
  }

  const completedStagesCount = stagesWithStatus.filter((s) => s.isCompleted).length;

  return {
    targetRole: roadmap.title,
    roleSlug: roadmap.slug,
    category: roadmap.category,
    estimatedDuration: roadmap.estimatedDuration,
    description: roadmap.description,
    readinessPercentage,
    completedStagesCount,
    totalStagesCount: stagesWithStatus.length,
    nextRecommendedSkill: nextRecommendedSkill || { skill: requiredSkills[0] || 'JavaScript', stageNumber: 1, stageTitle: 'Stage 1' },
    requiredSkills,
    masteredSkills,
    missingSkills,
    stages: stagesWithStatus,
    // Keep backwards-compatibility milestone format for any legacy consumers
    milestones: stagesWithStatus.map((s) => ({
      stage: s.stage,
      description: s.description,
      recommendedActions: s.recommendedActions || [],
      targetSkills: s.targetSkills || [],
      estimatedDuration: s.estimatedDuration || '3 Weeks',
      stageNumber: s.stageNumber,
      isCompleted: s.isCompleted,
      completionStatus: s.completionStatus
    }))
  };
};

module.exports = {
  CANONICAL_ROADMAPS,
  ROLE_ALIASES,
  getRoleKey,
  getRoleRoadmap,
  calculateRoleRecommendations,
  normalizeSkillString
};
