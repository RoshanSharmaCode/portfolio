export const navItems = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Contacts', href: '#contact', id: 'contact' },
];

export const skillGroups = [
  {
    title: 'Languages',
    skills: ['JavaScript', 'TypeScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'REST API Development', 'JWT Authentication', 'Authorization', 'Bcrypt', 'Zod'],
  },
  {
    title: 'Databases',
    skills: ['PostgreSQL', 'SQL', 'MongoDB', 'Mongoose'],
  },
  {
    title: 'Frontend',
    skills: ['React.js', 'React Router', 'Context API', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    title: 'Testing',
    skills: ['Vitest', 'Supertest', 'MongoMemoryServer', 'API Testing'],
  },
  {
    title: 'Tools & Services',
    skills: ['Git', 'GitHub', 'Postman', 'Vite', 'Cloudinary', 'Clerk', 'Sentry', 'Vercel', 'Render', 'Neon'],
  },
];

export type Project = {
  number: string;
  discipline: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  technologies: string[];
  repository: string;
  demo: string;
  storageScreenshot?: string;
  screenshot?: string;
  screenshotAlt?: string;
};

export const projects: Project[] = [
  {
    number: '01',
    discipline: 'Finance management',
    title: 'Expense Tracker',
    subtitle: 'Finance Management Application',
    description:
      'A full-stack finance management application with a React frontend and a PostgreSQL-backed REST API for managing transactions and viewing financial summaries.',
    features: [
      'Income and expense transaction management with predefined shared categories',
      'JWT authentication, protected routes and user-specific transaction access',
      'Financial summaries and monthly income/expense breakdowns using SQL aggregation',
      'Relational PostgreSQL schema with foreign keys, constraints and indexes',
      'Request validation with Zod and centralized API error handling',
      'Deployed frontend on Vercel, backend on Render and database on Neon',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'SQL', 'pg', 'JWT', 'Bcrypt', 'Zod'],
    repository: 'https://github.com/RoshanSharmaCode/Expense-Tracker',
    demo: 'https://expense-tracker-tau-roan-42.vercel.app/',
    storageScreenshot: '/manus-storage/expense-tracker_c8d397f6.webp',
    screenshot: '/project-shots/expense-tracker.webp',
    screenshotAlt: 'Screenshot of the Expense Tracker sign-in screen from its live demo.',
  },
  {
    number: '02',
    discipline: 'Recruitment platform',
    title: 'Job Portal',
    subtitle: 'Full-Stack Recruitment Platform',
    description:
      'A recruitment platform connecting job seekers and recruiters through job discovery and recruitment management workflows.',
    features: [
      'Job seeker and recruiter workflows',
      'Job and company management with protected routes',
      'Resume uploads and application management',
      'Cloudinary integration for uploaded assets',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Clerk', 'Cloudinary'],
    repository: 'https://github.com/RoshanSharmaCode/Job-Portal',
    demo: 'https://job-portal-client-self-chi.vercel.app/',
    storageScreenshot: '/manus-storage/job-portal_a6f96ae9.webp',
    screenshot: '/project-shots/job-portal.webp',
    screenshotAlt: 'User-supplied screenshot of the Job Portal page showing job search, filters and listings.',
  },
  {
    number: '03',
    discipline: 'Restaurant reservations',
    title: 'QuickDine',
    subtitle: 'Multi-Restaurant Booking Platform',
    description:
      'A multi-restaurant booking platform with role-based dashboards and reservation management.',
    features: [
      'Customer, restaurant owner and admin workflows',
      'Role-based dashboards with JWT-protected routes',
      'Restaurant and reservation management',
      'Cloudinary image integration',
    ],
    technologies: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    repository: 'https://github.com/RoshanSharmaCode/QuickDine',
    demo: 'https://quick-dine-phi.vercel.app/',
    storageScreenshot: '/manus-storage/quickdine_45c6c529.webp',
    screenshot: '/project-shots/quickdine.webp',
    screenshotAlt: 'User-supplied screenshot of QuickDine showing the restaurant discovery hero and table-search controls.',
  },
  {
    number: '04',
    discipline: 'Authentication',
    title: 'MERN Authentication System',
    subtitle: 'Account verification and recovery',
    description:
      'An authentication system with account verification and password recovery functionality.',
    features: [
      'User registration and login',
      'JWT authentication with HTTP-only cookies',
      'Email verification and OTP-based password reset',
      'Protected routes and password hashing',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Nodemailer'],
    repository: 'https://github.com/RoshanSharmaCode/MERN-auth',
    demo: 'https://mern-auth-vovw.vercel.app/',
    storageScreenshot: '/manus-storage/mern-auth_efa435b7.webp',
    screenshot: '/project-shots/mern-auth.webp',
    screenshotAlt: 'Screenshot of the MERN authentication app from its live demo.',
  },
];
