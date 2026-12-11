export const PROFILE = {
  name: 'Sokun En',
  brand: 'Sokun.dev',
  roleBadge: 'Angkor University',
  department: 'CS - Y3S1 - P21',
  university: 'Angkor University',
  location: 'Siem Reap, Cambodia',
  locationUpper: 'SIEM REAP, CAMBODIA',
  email: 'sokunen6@gmail.com',
  phones: ['+855 87 313 767', '066 611 993'],
  phoneHref: 'tel:+85587313767',
  telegramHandle: '@En126u',
  telegramUrl: 'https://t.me/En126u',
  githubHandle: '@sokunen6-byte',
  githubUrl: 'https://github.com/sokunen6-byte',
  facebookLabel: 'Sokun En',
  facebookUrl: 'https://www.facebook.com/share/19D2jQP2CJ/',
  spotifyPlaylistUrl: 'https://open.spotify.com/playlist/0vvXsWCC9xrXsKd4FyS8kM',
  spotifyEmbedUrl: 'https://open.spotify.com/embed/playlist/0vvXsWCC9xrXsKd4FyS8kM?utm_source=generator&theme=0',
  typingTitles: [
    'Computer Science Student',
    'Full-Stack Web Developer',
    '3D & Interactive Web Builder',
    'Database & .NET Developer',
  ],
  heroBio:
    "I'm Sokun En, a Computer Science student in Siem Reap, Cambodia. I combine clean architecture, interactive 3D web experiences, and reliable database design to turn creative ideas into fast, practical software.",
  aboutParagraphs: [
    "I'm a Computer Science student at Angkor University dedicated to building modern web applications, desktop software, and scalable database systems. I enjoy transforming ideas into responsive, high-performance digital experiences while continuously sharpening my engineering fundamentals.",
    'My hands-on work spans interactive React & Three.js frontends, C# (.NET) desktop applications backed by SQL Server (SSMS), and full-stack web architecture—always focusing on clean UI, maintainability, and thoughtful UX.',
  ],
};

export const PROJECTS = [
  {
    slug: 'web-design',
    title: 'Web Design Portfolio',
    image: '/images/portfolio-preview.jpg',
    imageAlt: 'Web Design Portfolio project preview',
    shortDescription:
      'An interactive developer portfolio featuring dark glassmorphism, physics-driven 3D WebGL visuals, GSAP motion, and a live Supabase guestbook.',
    fullDescription: [
      'A modern personal developer portfolio designed with a deep midnight royal-blue aesthetic, interactive Three.js / React Three Fiber 3D physics lanyard badge, and smooth GSAP scroll animations.',
      'Built with React 19, Vite 8, client-side routing, accessible top-layer dialogs, and a live Supabase Postgres & Storage backend.',
    ],
    highlights: [
      'Interactive 3D physics hanging ID lanyard powered by React Three Fiber, Rapier & Meshline',
      'GSAP ScrollTrigger reveals, Spider-Man cursor spotlight portrait, and View Transition routing',
      'Live Supabase guestbook with avatar storage and graceful local storage fallback',
    ],
    technologies: ['React', 'Vite', 'Three.js', 'Rapier Physics', 'GSAP', 'Supabase', 'CSS3'],
    actions: [
      { label: 'Live Demo', href: 'https://sokunen6-byte.github.io/My_Portfolio/', primary: true, external: true },
      { label: 'GitHub Repo', href: 'https://github.com/sokunen6-byte/portfolio', primary: false, external: true },
    ],
  },
  {
    slug: 'online-food-ordering-system',
    title: 'Online Food Ordering System',
    image: '/images/food-ordering.jpg',
    imageAlt: 'Online Food Ordering System React web app preview',
    shortDescription:
      'A responsive React.js & Vite food ordering web app featuring menu search/filtering, shopping cart with coupons, checkout validation, and order tracking.',
    fullDescription: [
      'Built with React.js and Vite as a Y3S1 student project, this Online Food Ordering System demonstrates modular functional components, unidirectional data flow via props, lifted state, and immutable ES6 array operations.',
      'Users can browse and filter dishes, manage cart quantities and coupon discounts with automatic price totals, complete validated checkout forms, and review order confirmation & history persisted in localStorage.',
    ],
    highlights: [
      'Menu browsing with live search, category filtering, and item availability checks',
      'Interactive shopping cart with quantity controls, coupon calculation, and automatic totals',
      'Controlled checkout form validation, order IDs (ORD-1001), and localStorage order history',
    ],
    technologies: ['React', 'Vite', 'JavaScript', 'CSS3', 'localStorage', 'Vercel'],
    actions: [
      { label: 'Live Demo', href: 'https://online-food-odering-system.vercel.app', primary: true, external: true },
      { label: 'GitHub Repo', href: 'https://github.com/sokunen6-byte/online-food-odering-system', primary: false, external: true },
    ],
  },
  {
    slug: 'library-system',
    title: 'University Library Management System',
    image: '/images/library-system.png',
    imageAlt: 'University Library Management System desktop application preview',
    shortDescription:
      'A full-featured C# Windows Forms (.NET Framework 4.7.2), ADO.NET, and SQL Server desktop platform for university library circulation and inventory.',
    fullDescription: [
      'University Library Management System (ULMS) is a Windows desktop application built with C# Windows Forms (.NET Framework 4.7.2), ADO.NET, and Microsoft SQL Server to digitize university library operations.',
      'Provides separate role-based portals for Administrators and Librarians, enforcing inventory consistency through explicit ADO.NET SqlTransaction blocks, parameterized queries, live dashboard KPIs, overdue tracking, and CSV report exports.',
    ],
    highlights: [
      'Role-based Administrator and Librarian portals for books, students, circulation & supplier purchases',
      'Explicit ADO.NET SqlTransaction integrity and parameterized SQL Server queries',
      'Live operational dashboard KPIs, overdue tracking, and one-click CSV report exports',
    ],
    technologies: ['C#', '.NET 4.7.2', 'Windows Forms', 'ADO.NET', 'SQL Server'],
    actions: [
      { label: 'GitHub Repo', href: 'https://github.com/sokunen6-byte/library-management-System', primary: true, external: true },
      { label: 'Inquire / Ask Details', href: '/#contact', primary: false, external: false },
    ],
  },
  {
    slug: 'en-store',
    title: 'EnStore — Curated E-Commerce',
    image: '/images/en-store.svg',
    imageAlt: 'EnStore React and Django full-stack e-commerce preview',
    shortDescription:
      'A decoupled full-stack e-commerce platform built with React 19 + Vite and Django 5.2 + DRF + PostgreSQL featuring JWT auth, Bakong KHQR, and EN/KM localization.',
    fullDescription: [
      'EnStore is an individual Y3S1 Python full-stack project combining a React 19 + Vite 8 + Tailwind CSS storefront with a Django 5.2 + Django REST Framework API backed by PostgreSQL.',
      'Engineered with JWT authentication, a persistent shopping basket, editorial product showcases, light/dark theming, bilingual English/Khmer (EN / KM) localization, and multi-method checkout including Bakong KHQR, Credit/Debit Card, and Cash on Delivery.',
    ],
    highlights: [
      'Decoupled React 19 + Vite frontend paired with Django 5.2, DRF & PostgreSQL REST API',
      'JWT authentication, persistent shopping basket, and light/dark theme switching',
      'Multi-method checkout (Bakong KHQR, Card, Cash on Delivery) and EN / KM bilingual UI',
    ],
    technologies: ['Python', 'Django', 'DRF', 'PostgreSQL', 'React 19', 'Vite', 'Tailwind CSS'],
    actions: [
      { label: 'GitHub Repo', href: 'https://github.com/sokunen6-byte/en-store', primary: true, external: true },
      { label: 'Collaborate / Ask Details', href: '/#contact', primary: false, external: false },
    ],
  },
  {
    slug: 'careerlens',
    title: 'CareerLens — Recruitment & ATS (Team)',
    image: '/images/careerlens.jpg',
    imageAlt: 'CareerLens full-stack recruitment platform and ATS preview',
    shortDescription:
      'A full-stack University Recruitment & Applicant Tracking System (ATS) built with a team using React 19, Django 5.2, DRF, PostgreSQL, and a 24/7 Telegram bot.',
    fullDescription: [
      'CareerLens is a team-built full-stack recruitment and Applicant Tracking System (ATS) engineered to connect university students, graduates, and employers across Cambodia.',
      'Streamlines the entire hiring lifecycle—from bilingual EN/KH job discovery and application tracking to technical interviews, job offers, resume diagnostics, and instant job search via the @careerlens_jobs_bot Telegram bot.',
    ],
    highlights: [
      'Full-stack React 19 + Vite 8 frontend (Vercel) paired with Django 5.2 + DRF backend (Render) & Neon PostgreSQL 16',
      'End-to-end ATS pipeline: job discovery, application tracking, technical interviews, offers & resume diagnostics',
      'Bilingual EN / KH interface with light/dark theming and interactive 24/7 Telegram recruitment bot',
    ],
    technologies: ['React 19', 'Vite 8', 'Django 5.2', 'DRF', 'PostgreSQL', 'Telegram Bot'],
    actions: [
      { label: 'Live Demo', href: 'https://careerlens-2k26.vercel.app', primary: true, external: true },
      { label: 'GitHub Repo', href: 'https://github.com/Laykimhoung/careerlens', primary: false, external: true },
    ],
  },
];

export const CERTIFICATES = [
  {
    id: 'cs-coursework',
    issuer: 'Angkor University',
    year: '2026',
    title: 'Computer Science Core Curriculum',
    description: 'Object-oriented programming, data structures, algorithms, and software engineering foundations.',
  },
  {
    id: 'fullstack-web',
    issuer: 'Specialization',
    year: '2026',
    title: 'Modern Full-Stack Web Development',
    description: 'Responsive UI engineering with React, HTML5, CSS3, JavaScript, Three.js, and PHP backends.',
  },
  {
    id: 'dbms-dotnet',
    issuer: 'Systems Track',
    year: '2026',
    title: 'Relational Databases & .NET Systems',
    description: 'Normalized SQL Server (SSMS) schema design, query optimization, and C# (.NET) application architecture.',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'projects-built',
    metric: '5+',
    title: 'Software & Web Systems Built',
    description: 'Designed and delivered end-to-end interactive web portfolios and relational desktop database applications.',
  },
  {
    id: 'languages-tools',
    metric: '12+',
    title: 'Languages, Frameworks & Tools',
    description: 'Hands-on building across Python, Java, JavaScript, React, Three.js, C++, C#, PHP, SQL, and Git.',
  },
  {
    id: 'cs-builder',
    metric: 'CS',
    title: 'Active Developer in Siem Reap',
    description: 'Combining academic Computer Science foundations at Angkor University with modern AI-accelerated engineering.',
  },
];

export const TECH_STACK = [
  { name: 'React', badge: 'Re', color: '#38bdf8' },
  { name: 'JavaScript', badge: 'JS', color: '#facc15', darkText: true },
  { name: 'Python', badge: 'Py', color: '#3776ab' },
  { name: 'Django', badge: 'Dj', color: '#092e20' },
  { name: 'Three.js', badge: '3D', color: '#3b82f6' },
  { name: 'GSAP', badge: 'GS', color: '#22c55e', darkText: true },
  { name: 'Supabase', badge: 'SB', color: '#10b981' },
  { name: 'PostgreSQL', badge: 'PG', color: '#336791' },
  { name: 'C# / .NET', badge: 'C#', color: '#8b5cf6' },
  { name: 'SQL Server', badge: 'SQL', color: '#14b8a6' },
  { name: 'HTML5 / CSS3', badge: 'UI', color: '#f97316' },
  { name: 'Git & Vite', badge: 'Vt', color: '#6366f1' },
];
