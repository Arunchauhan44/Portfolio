export const personalInfo = {
  name: 'Arun Chauhan',
  role: 'Full Stack Developer',
  tagline: 'building scalable web applications',
  bio: "I'm a Full Stack Developer who loves crafting end-to-end web solutions — from pixel-perfect UIs to robust backend APIs. I've built real-world products including CRMs, real estate platforms, and business tools that solve actual problems. Passionate about clean architecture, maintainable code, and continuously growing as an engineer.",
  email: 'arunchauhan46674@gmail.com',
  phone: '+91 8279893471',
  github: 'https://github.com/arunchauhan44',
  linkedin: 'https://www.linkedin.com/in/arun-chauhan-42794835a/',
};

export const skills = [
  { name: 'React.js', icon: '⚛️' },
  { name: 'Node.js', icon: '🟢' },
  { name: 'Express.js', icon: '⚡' },
  { name: 'TypeScript', icon: '🔷' },
  { name: 'MongoDB', icon: '🍃' },
  { name: 'PostgreSQL', icon: '🐘' },
];

export const tools = [
  { name: 'VS Code', icon: '🖥️' },
  { name: 'Git', icon: '🌿' },
  { name: 'Postman', icon: '📮' },
  { name: 'Docker', icon: '🐳' },
  { name: 'Figma', icon: '🎨' },
];

export const aboutCards = [
  {
    icon: '💻',
    title: 'Tech Stack',
    desc: 'React, Node, Express, TypeScript, MongoDB, PostgreSQL',
  },
  {
    icon: '🎓',
    title: 'Education',
    desc: 'B.Tech in Computer Science & Engineering',
  },
  {
    icon: '🚀',
    title: 'Projects',
    desc: '3+ production-level full stack applications',
  },
];

export const expertise = [
  {
    icon: '🌐',
    title: 'Frontend Development',
    desc: 'Building responsive, scalable web interfaces with React.js and TypeScript — clean, fast, and user-first.',
  },
  {
    icon: '⚙️',
    title: 'Backend Development',
    desc: 'Designing RESTful APIs and business logic with Node.js and Express.js — secure, maintainable, and efficient.',
  },
  {
    icon: '🗄️',
    title: 'Database Design',
    desc: 'Architecting efficient schemas with MongoDB and PostgreSQL — optimised queries and solid data modelling.',
  },
  {
    icon: '🔗',
    title: 'Full Stack Integration',
    desc: 'Wiring frontend and backend into cohesive products — auth, state management, real-time features, and deployment.',
  },
];

export const projects = [
  {
    title: 'Hauzzi',
    type: 'Real Estate Platform',
    desc: 'A full-featured real estate platform where users can list, sell, or rent properties. Includes advanced property search, filters, listing management, and secure user authentication.',
    tags: ['React.js', 'Node.js', 'MongoDB', 'Express.js'],
    bg: '#fce7f3',
    emoji: '🏠',
  },
  {
    title: 'Veranda CRM',
    type: 'Business CRM',
    desc: 'A comprehensive CRM to manage staff attendance, company branches, leads, follow-ups, meetings, and sales pipelines — all within one unified dashboard.',
    tags: ['React.js', 'Node.js', 'PostgreSQL', 'TypeScript'],
    bg: '#dbeafe',
    emoji: '📊',
  },
  {
    title: 'Nuvaie CRM',
    type: 'Car Detailing CRM',
    desc: 'Specialized CRM for car detailing businesses — create leads, manage multiple job cards per customer, generate invoices, and process payments seamlessly.',
    tags: ['React.js', 'Express.js', 'MongoDB', 'Node.js'],
    bg: '#d1fae5',
    emoji: '🚗',
  },
];

export const contactLinks = [
  { icon: '📧', label: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { icon: '📱', label: personalInfo.phone, href: `tel:${personalInfo.phone}` },
  { icon: '💼', label: 'LinkedIn', href: personalInfo.linkedin },
  { icon: '🐙', label: 'GitHub', href: personalInfo.github },
];
