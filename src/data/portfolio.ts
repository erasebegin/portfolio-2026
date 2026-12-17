export type ExperienceItem = {
  company: string;
  role: string;
  location: string;
  dates: string;
  summary: string;
  details: string[];
  technologies: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: 'Thinkdrops Education',
    role: 'Founder & Teacher',
    location: 'Berlin, Germany / Mainland China (Online)',
    dates: 'Aug 2026 – Present',
    summary: 'Founded an English education business teaching online, primarily to students in mainland China.',
    details: [
      'Collaborate with a training school in China to recruit students and connect them with teachers based in Europe.',
      'Coordinate teachers and students across China and Europe, alongside my own teaching.',
    ],
    technologies: ['Online teaching', 'International coordination'],
  },
  {
    company: 'Savisoft UG (haftungsbeschränkt)',
    role: 'Lead Developer / AI Orchestration Lead',
    location: 'Berlin, Germany (Remote)',
    dates: 'May 2022 – Jul 2026',
    summary: 'Led technical direction for SaviCase and moved the team toward AI-first engineering workflows.',
    details: [
      'Progressed from sole developer to leading a core team and coordinating a rotating network of 15+ freelancers.',
      'Architected and developed SaviCase, a case-management platform.',
      'Designed an agentic development setup coordinating coding agents across implementation, review and integration.',
      'By the end of the role, AI agents handled almost all software implementation; focus shifted to orchestration, technical strategy and quality oversight.',
    ],
    technologies: ['AI agents', 'Next.js', 'PostgreSQL', 'Prisma', 'React Query'],
  },
  {
    company: 'Rradar Ltd.',
    role: 'Frontend Engineer',
    location: 'Hull, UK (Remote)',
    dates: 'Sep 2022 – Dec 2024',
    summary: 'Led frontend development for an in-house AI legal assistant released as mobile and web applications.',
    details: [
      'Built the applications with React Native in collaboration with cross-functional teams.',
      'Delivered training on tools and frameworks to support knowledge sharing and team growth.',
    ],
    technologies: ['React', 'React Native', 'Node.js', 'SCSS', 'Vue.js'],
  },
  {
    company: 'Nexus Point',
    role: 'Frontend Developer',
    location: 'Chester, UK (Remote)',
    dates: 'Feb 2022 – Aug 2022',
    summary: 'Developed responsive eCommerce platforms for automotive retailers and contributed to a dealership operations platform.',
    details: [
      'Built interactive interfaces across devices using Vue.js.',
      'Contributed to Apex, a CRM, CMS and admin platform for managing dealership inventory, operations and content.',
    ],
    technologies: ['Vue.js', 'Nuxt', 'SCSS'],
  },
  {
    company: 'Isha Foundation',
    role: 'Frontend Developer',
    location: 'London, UK (Remote)',
    dates: 'Mar 2021 – Oct 2023',
    summary: 'Volunteered on landing pages, interactive experiences and core infrastructure for the foundation’s European websites.',
    details: [
      'Worked with Next.js, React, Tailwind and the Canvas API to improve engagement and accessibility.',
      'Supported the nurturing volunteer team, providing care and assistance to programme participants.',
    ],
    technologies: ['Next.js', 'React', 'Canvas API', 'Tailwind CSS'],
  },
  {
    company: 'Apacio Ltd.',
    role: 'Frontend Developer',
    location: 'Reading, UK (Remote)',
    dates: 'Jan 2021 – Sep 2021',
    summary: 'Built responsive Next.js websites as part of a small, agile-driven team.',
    details: [
      'Developed pixel-perfect, high-performance sites and supported rapid iteration through agile delivery and feature branches.',
    ],
    technologies: ['Next.js', 'GraphQL', 'Wagtail CMS', 'Styled Components'],
  },
  {
    company: 'Thinkdrops',
    role: 'Frontend Developer',
    location: 'Nottingham, UK (Remote)',
    dates: 'Jan 2019 – Jan 2021',
    summary: 'Designed and built websites, portfolios, blogs and eCommerce platforms for creatives.',
    details: [
      'Managed projects from client consultation through deployment and created custom illustrations for visual storytelling.',
      'Built frontend solutions with HTML, Node.js, REST APIs, JSON and Sass while developing expertise in modern frameworks.',
    ],
    technologies: ['Next.js', 'Gatsby', 'Contentful', 'Styled Components'],
  },
];

export const selectedWork = [
  {
    number: '01',
    category: 'AI engineering · Savisoft',
    title: 'From software delivery to agent orchestration',
    description:
      'Architected SaviCase, then designed an AI-first development setup coordinating coding agents across implementation, review and integration.',
    note: 'Technical strategy · Quality oversight',
  },
  {
    number: '02',
    category: 'Product engineering · Rradar',
    title: 'An AI legal assistant, on web and mobile',
    description:
      'Led frontend development for the company’s flagship in-house AI legal assistant, released as React Native mobile and web applications.',
    note: 'React Native · Cross-functional delivery',
  },
  {
    number: '03',
    category: 'Education · Thinkdrops Education',
    title: 'Teaching across borders',
    description:
      'Founded an online English education business, connecting students in mainland China with teachers based in Europe.',
    note: 'Teaching · International coordination',
  },
] as const;

export const skillGroups = [
  {
    title: 'AI & orchestration',
    items: [
      'Agent orchestration',
      'Agentic development workflows',
      'Local AI agents',
      'Ollama',
      'OCR and speech-to-text models',
      'Pi',
      'Hermes Agent',
      'ChatGPT',
      'OpenCode',
      'Claude Code',
      'Aider',
      'Custom software development',
    ],
  },
  {
    title: 'Languages & frameworks',
    items: ['TypeScript', 'JavaScript / Node.js', 'React', 'Next.js', 'Vue.js', 'Gatsby', 'React Native'],
  },
  {
    title: 'UI & state',
    items: ['Chakra UI', 'Tailwind CSS', 'SCSS / Sass', 'Styled Components', 'Formik', 'React Query'],
  },
  {
    title: 'Data & tools',
    items: ['PostgreSQL', 'Prisma', 'GraphQL', 'Contentful', 'Stripe', 'Git', 'Jira'],
  },
] as const;

export const languages = [
  { name: 'English', level: 'Native' },
  { name: 'German', level: 'Intermediate · B2' },
  { name: 'Chinese', level: 'Advanced · HSK 6' },
] as const;
