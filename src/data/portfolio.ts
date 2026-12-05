export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  tags: string[];
  badgeLabel: string;
  status?: string;
  description: string;
  features: string[];
  visualType: 'aura' | 'messaging' | 'verification';
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year?: string;
  category: 'Internship' | 'Cybersecurity' | 'AI & Tech' | 'Recognition';
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  detail: string;
  tag: string;
}

export const HERO_DATA = {
  greeting: "Hello, I'm Bharath S S.",
  subheading:
    'Building Secure Digital Solutions. Exploring Technology. Creating Impact.',
  intro:
    "I'm a Computer Science and Engineering student specializing in Cyber Security, passionate about building practical solutions through programming, security research and technology.",
  floatingLabels: [
    'Web App Security',
    'VAPT',
    'API Security',
    'Python',
    'Cryptography',
    'L1 SOC',
  ],
};

export const ABOUT_DATA = {
  title: 'A Little About Me',
  paragraphs: [
    "I'm Bharath S S, a B.E. Computer Science and Engineering student specializing in Cyber Security at Dhanalakshmi College of Engineering.",
    'My interests include Web Application Security, Vulnerability Assessment and Penetration Testing, API Security, Python development and secure software solutions.',
    'Through internships, training programs and independent projects, I continuously work on improving my technical knowledge and practical problem-solving abilities.',
    'I believe in continuous learning, building meaningful solutions and exploring new technologies.',
  ],
  highlights: [
    { label: 'Focus', value: 'Web App & API Security' },
    { label: 'Practice', value: 'VAPT & L1 SOC Essentials' },
    { label: 'Degree', value: 'B.E. CSE (Cyber Security)' },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Foundational languages for systems & security tooling',
    accent: 'sky',
    items: ['Python', 'C', 'C++', 'Java'],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    subtitle: 'Offensive assessment, defense & risk workflows',
    accent: 'cobalt',
    items: [
      'VAPT',
      'Web Application Security',
      'API Security',
      'Ethical Hacking',
      'OWASP Top 10',
      'L1 SOC Essentials',
      'Vulnerability Management',
      'Risk Assessment',
      'Threat Analysis',
      'Incident Response',
    ],
  },
  {
    id: 'tools',
    title: 'Security Tools',
    subtitle: 'Reconnaissance, traffic inspection & testing suites',
    accent: 'ice',
    items: [
      'Burp Suite',
      'Nmap',
      'Wireshark',
      'Metasploit',
      'SQLMap',
      'OWASP ZAP',
      'Kali Linux',
    ],
  },
  {
    id: 'development',
    title: 'Development',
    subtitle: 'Backend APIs, desktop apps & version control',
    accent: 'azure',
    items: ['Git', 'GitHub', 'Flask', 'FastAPI', 'CustomTkinter', 'Web Development'],
  },
  {
    id: 'ai-data',
    title: 'AI & Data',
    subtitle: 'Structured knowledge & intelligent systems',
    accent: 'periwinkle',
    items: [
      'Knowledge Graphs',
      'Neo4j',
      'Recommendation Systems',
      'AI Fundamentals',
    ],
  },
  {
    id: 'core-areas',
    title: 'Core Areas',
    subtitle: 'Architectural & cryptographic security domains',
    accent: 'cerulean',
    items: [
      'Network Security',
      'Secure Software Development',
      'Endpoint Security',
      'Access Control',
      'Cryptography',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aura-usb',
    number: '01',
    title: 'AURA USB Security Console',
    subtitle: 'Endpoint Access-Control & Monitoring Suite',
    tags: ['Python', 'CustomTkinter'],
    badgeLabel: 'Technologies',
    description:
      'A USB device authentication and access-control solution designed to monitor and control removable storage devices.',
    features: [
      'USB device detection',
      'Device authentication',
      'Drive enable/disable controls',
      'Activity logging',
      'Password-protected access',
      'Administrative desktop interface',
    ],
    visualType: 'aura',
  },
  {
    id: 'secure-messaging',
    number: '02',
    title: 'Secure Messaging Application',
    subtitle: 'End-to-End Encrypted Communication',
    tags: ['Python', 'Cryptography'],
    badgeLabel: 'Technologies',
    status: 'In Development',
    description:
      'A secure two-user messaging application focused on end-to-end encrypted communication.',
    features: [
      'Secure message exchange',
      'Cryptographic workflows',
      'Message confidentiality',
    ],
    visualType: 'messaging',
  },
  {
    id: 'job-verification',
    number: '03',
    title: 'Secure Job & Internship Verification Platform',
    subtitle: 'Trust-First Opportunity Verification',
    tags: ['Full-Stack Web Application', 'Cybersecurity'],
    badgeLabel: 'Category',
    description:
      'An independent platform concept designed to help verify job and internship opportunities and reduce fraudulent recruitment risks.',
    features: [
      'Secure verification workflows',
      'Structured opportunity information',
      'User-oriented security controls',
      'Secure software development principles',
    ],
    visualType: 'verification',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'supraja-vapt-soc',
    company: 'Supraja Technologies',
    role: 'Cyber Security Intern – VAPT and L1 SOC Essentials',
    period: 'July 2026 – October 2026',
    location: 'Vijayawada',
    highlights: [
      'Completed an on-site internship in Web Application VAPT and L1 SOC Essentials.',
      'Delivered a project under professional supervision.',
      'Recognized for dedication, reliability and timely task completion.',
    ],
  },
  {
    id: 'rd-infro',
    company: 'RD INFRO TECHNOLOGY',
    role: 'Cyber Security Intern',
    period: 'June 2026 – July 2026',
    location: 'Chennai / Remote',
    highlights: [
      'Worked on cybersecurity projects involving threat analysis, vulnerability assessment, network security and incident response.',
      'Gained practical experience with security tools and assessment methodologies.',
    ],
  },
  {
    id: 'supraja-ethical-vapt',
    company: 'Supraja Technologies',
    role: 'Cyber Security Intern – Ethical Hacking / Web Application VAPT',
    period: 'January 2026 – May 2026',
    location: 'Vijayawada',
    highlights: [
      'Completed hands-on Web Application VAPT training.',
      'Conducted security assessments to identify and analyze vulnerabilities.',
      'Applied web security and risk assessment principles.',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ibm-bootcamp',
    title: 'IBM SkillsBuild Cybersecurity BootCamp',
    issuer: 'IBM SkillsBuild with BharatCares',
    year: '2026',
    category: 'Cybersecurity',
  },
  {
    id: 'supraja-vapt-cert',
    title: 'Cyber Security – VAPT Internship',
    issuer: 'Supraja Technologies',
    year: '2026',
    category: 'Internship',
  },
  {
    id: 'supraja-vapt-soc-cert',
    title: 'Cyber Security – VAPT and L1 SOC Essentials Internship',
    issuer: 'Supraja Technologies',
    year: '2026',
    category: 'Internship',
  },
  {
    id: 'supraja-excellence',
    title: 'Certificate of Excellence – Best Student of the Course',
    issuer: 'Supraja Technologies',
    category: 'Recognition',
  },
  {
    id: 'deloitte-forage',
    title: 'Deloitte Australia Cyber Job Simulation',
    issuer: 'Forage',
    category: 'Cybersecurity',
  },
  {
    id: 'infosys-netsec',
    title: 'Network Security',
    issuer: 'Infosys Springboard',
    year: '2026',
    category: 'Cybersecurity',
  },
  {
    id: 'infosys-rai',
    title: 'Fundamentals of Responsible AI',
    issuer: 'Infosys Springboard',
    year: '2025',
    category: 'AI & Tech',
  },
  {
    id: 'tech-mahindra',
    title: 'Cybersecurity',
    issuer: 'Tech Mahindra Foundation / Skill India Digital Hub',
    year: '2025',
    category: 'Cybersecurity',
  },
  {
    id: 'learnathon',
    title: 'Learnathon 2025',
    issuer: 'ICT Academy',
    year: '2025',
    category: 'AI & Tech',
  },
  {
    id: 'notion-badges',
    title: 'Notion AI Badge and Notion Workflows Badge',
    issuer: 'Notion',
    category: 'AI & Tech',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'dce',
    institution: 'Dhanalakshmi College of Engineering',
    degree: 'B.E. Computer Science and Engineering – Cyber Security',
    period: 'August 2024 – May 2028',
    location: 'Chennai, Tamil Nadu',
  },
  {
    id: 'hindu-hss',
    institution: 'Hindu Higher Secondary School',
    degree: 'Higher Secondary Certificate (HSC) – Computer Science',
    period: 'June 2022 – April 2024',
    location: 'Ambur, Tamil Nadu',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'best-student',
    tag: 'Excellence Award',
    title: 'Certificate of Excellence – Best Student of the Course at Supraja Technologies.',
    detail:
      'Awarded for standout technical performance and consistent engagement during cybersecurity training.',
  },
  {
    id: 'internship-recognition',
    tag: 'Professional Recognition',
    title:
      'Recognition for dedication, reliability and successful completion of internship tasks.',
    detail:
      'Acknowledged for disciplined execution and timely project delivery under professional supervision.',
  },
  {
    id: 'multi-program',
    tag: 'Continuous Learning',
    title:
      'Completed multiple cybersecurity, network security, responsible AI and industry simulation programs.',
    detail:
      'Built a broad foundation across IBM SkillsBuild, Infosys Springboard, Forage, ICT Academy and Skill India Digital Hub.',
  },
];

export const CONTACT_DATA = {
  heading: "Let's Create Something Meaningful.",
  text: "Have an opportunity, project idea or collaboration in mind? I'd love to connect.",
  email: 'bharath89405@gmail.com',
  linkedin: 'https://linkedin.com/in/-bharath-s-s',
  portfolio: 'https://bharath-sathish.github.io/BHARATH-PROTFOLIO',
};

