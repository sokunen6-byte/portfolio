export const PROFILE = {
  name: 'Sokun En',
  brand: 'Sokun.dev',
  roleBadge: 'CS STUDENT & DEVELOPER',
  department: 'COMPUTER SCIENCE',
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
    image: '/images/Web.png',
    imageAlt: 'Web Design Portfolio project preview',
    shortDescription:
      'An interactive developer portfolio featuring dark glassmorphism, physics-driven 3D WebGL visuals, GSAP motion, and a live guestbook.',
    fullDescription: [
      'A modern personal developer portfolio designed with a deep midnight royal-blue aesthetic, interactive Three.js / React Three Fiber 3D physics lanyard badge, and smooth GSAP scroll animations.',
      'Built by combining AI-accelerated engineering workflows with solid React component architecture, client-side routing, accessible top-layer dialogs, and Supabase integration.',
    ],
    highlights: [
      'Interactive 3D physics hanging ID lanyard powered by React Three Fiber, Rapier & Meshline',
      'GSAP ScrollTrigger reveals, character-scramble headings, and View Transition routing',
      'Live Supabase guestbook with avatar storage and graceful local storage fallback',
    ],
    technologies: ['React', 'Vite', 'Three.js', 'Rapier Physics', 'GSAP', 'Supabase', 'CSS3'],
    actions: [
      { label: 'Live Demo', href: 'https://sokunen6-byte.github.io/My_Portfolio/', primary: true, external: true },
      { label: 'Source Code', href: 'https://github.com/sokunen6-byte/portfolio', primary: false, external: true },
    ],
  },
  {
    slug: 'library-system',
    title: 'Library Management System',
    image: '/images/Net.png',
    imageAlt: 'Library Management System desktop application preview',
    shortDescription:
      'A digital C# (.NET) and SQL Server platform built to replace manual paper records across book cataloging and borrowing workflows.',
    fullDescription: [
      'A desktop Library Management System engineered to digitize daily library operations—eliminating error-prone paper ledgers with fast search, structured records, and automated status tracking.',
      'Backed by a normalized relational database in SQL Server Management Studio (SSMS) to ensure data integrity across book inventory, student borrowers, due dates, and return logs.',
    ],
    highlights: [
      'Complete book inventory CRUD, ISBN/category filtering, and real-time availability checks',
      'Member registration and borrowing/return lifecycle tracking',
      'Relational SQL Server schema with foreign-key integrity and fast indexed lookups',
    ],
    technologies: ['C#', '.NET', 'SQL Server (SSMS)', 'Relational DBMS', 'Windows Forms'],
    actions: [
      { label: 'Inquire / Request Demo', href: '/#contact', primary: true, external: false },
    ],
  },
  {
    slug: 'nextgen-system',
    title: 'Super Best Software System',
    image: '/images/Soon.jpg',
    imageAlt: 'Upcoming flagship software system teaser',
    shortDescription:
      'Next-generation flagship software platform currently in active R&D—blending modern full-stack architecture with intelligent automation.',
    fullDescription: [
      'An ambitious upcoming software system currently in active architecture and prototyping—"the best system that has never existed before, preparing to launch on this Galaxy."',
      'Focused on uniting modern full-stack web performance, clean relational data modeling, and AI-assisted workflows into one cohesive product.',
    ],
    highlights: [
      'Modular full-stack architecture designed for speed and extensibility',
      'Intelligent AI-assisted workflow automation and real-time data sync',
      'Currently in active development — stay tuned for public release',
    ],
    technologies: ['Python', 'React', 'Supabase', 'AI Integration', 'In Development'],
    actions: [
      { label: 'Collaborate / Ask Details', href: '/#contact', primary: true, external: false },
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
  { name: 'Three.js', badge: '3D', color: '#3b82f6' },
  { name: 'GSAP', badge: 'GS', color: '#22c55e', darkText: true },
  { name: 'Supabase', badge: 'SB', color: '#10b981' },
  { name: 'Python', badge: 'Py', color: '#3776ab' },
  { name: 'Java', badge: 'Jv', color: '#ef4444' },
  { name: 'HTML5', badge: 'H5', color: '#f97316' },
  { name: 'CSS3', badge: 'C3', color: '#2563eb' },
  { name: 'PHP', badge: 'PHP', color: '#777bb4' },
  { name: 'C++ / C#', badge: 'C#', color: '#8b5cf6' },
  { name: 'SQL & Git', badge: 'SQL', color: '#14b8a6' },
];
