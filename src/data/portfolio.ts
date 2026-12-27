/** Central portfolio data for Umesh Mali. Every fact comes from the resume. */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Umesh Mali',
  displayName: 'Umesh Mali',
  firstName: 'UMESH',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'AN UMESH MALI ORIGINAL',
  role: 'Full Stack Java Developer',
  tagline: ['Full Stack Java Developer', 'Spring Boot', 'FinTech & BFSI'],
  intro:
    'Software Programmer at Image InfoSystems and Full Stack Java Developer in FinTech & BFSI, building banking applications with Java, Spring Boot, Hibernate, SQL, React and REST APIs. 500+ DSA problems solved.',
  location: 'Kochi, Kerala',
  email: 'maliumesh135@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/umesh-mali88/',
    github: 'https://github.com/maliumesh1',
  },
  resumePdf: '/assets/Umesh_Mali_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Umesh Mali',
  },
  interests: ['System Design', 'Microservices (Spring Boot)', 'FinTech & Payment Systems'],
};

export const education = [
  {
    school: 'Keystone School of Engineering',
    place: 'Pune',
    degree: 'Bachelor of Engineering -Computer Engineering',
    period: 'June 2025',
    score: 'CGPA 8.62',
  },
  {
    school: 'Maharashtra State Board',
    place: 'Latur',
    degree: 'Class 12',
    period: 'May 2021',
    score: '83.83%',
  },
];

export const experience = [
  {
    company: 'Image InfoSystems',
    role: 'Software Programmer',
    place: 'Kochi',
    period: 'February 2026 – Present',
    points: [
      'Built Cheque Truncation System features: batch and cheque entry workflows with paginated cheque grids.',
      'Scheduled clearing-house routing for electronic fund transfers with 5,000+ daily transactions.',
      'Revamped batch validation and exception handling in the ACH pipeline.',
    ],
  },
  {
    company: 'AI Variant',
    role: 'Full Stack Developer Intern',
    place: 'Remote',
    period: 'July 2025 – October 2025',
    points: [
      'Built user authentication and profile management; reduced average page load time.',
      'Created 7 reusable, responsive React components.',
      'Developed 5 REST API endpoints using Spring Boot.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when the repository isn't public -the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'paytrack',
    title: 'PayTrack',
    year: '2025',
    genre: 'Full-Stack • Fintech • Payments',
    logline: 'A Spring Boot application with role-based security and Razorpay online payments.',
    stack: ['Spring Boot', 'Spring Security', 'React', 'Thymeleaf', 'PostgreSQL', 'Razorpay'],
    build: [
      'Built RESTful backend services in Spring Boot with Spring Security authentication and role authorization.',
      'Integrated the Razorpay payment gateway for online transactions.',
    ],
    features: ['Authentication and role authorization', 'Razorpay payments', '10 REST API endpoints'],
    metrics: [
      { value: '10', label: 'REST API endpoints' },
      { value: '15%', label: 'better API response time' },
      { value: '18%', label: 'less transaction processing time' },
    ],
    github: 'https://github.com/maliumesh1/PayTrack', // dummy, replace with real repo
    // live: 'https://paytrack-demo.vercel.app', // Live preview: uncomment when deployed
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'flow',
  },
  {
    id: 'meditrack',
    title: 'MediTrack',
    year: '2024 – 2025',
    genre: 'Full-Stack • Healthcare',
    logline: 'Doctor, patient and appointment management with secured REST APIs.',
    stack: ['Spring Boot', 'Spring Security', 'React', 'MySQL', 'Spring Data JPA'],
    build: [
      'Built REST API endpoints in Spring Boot with Spring Security controls.',
      'Used Spring Data JPA with MySQL and added backend validations.',
    ],
    features: ['Doctor, patient and appointment modules', 'Secured APIs', 'Backend validations'],
    metrics: [
      { value: '7', label: 'REST API endpoints' },
      { value: '150ms', label: 'lower response latency' },
      { value: 'JPA', label: 'data access with MySQL' },
    ],
    github: 'https://github.com/maliumesh1/meditrack', // dummy, replace with real repo
    // live: 'https://meditrack-demo.vercel.app', // Live preview: uncomment when deployed
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'shield',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'leetcode',
    title: 'Top 6% Globally',
    org: 'LeetCode Contest',
    detail: 'Ranked 1,561 out of 26,644+ participants.',
    laurel: 'Contest Rank',
  },
  {
    id: 'problems',
    title: '500+ Problems Solved',
    org: 'Competitive Programming',
    detail: 'Solved across competitive programming platforms.',
    laurel: 'Problem Solver',
  },
  {
    id: 'nmms',
    title: 'NMMS Scholar',
    org: 'National Means-cum-Merit Scholarship',
    detail: 'All Maharashtra Rank 13.',
    laurel: 'State Rank 13',
  },
  {
    id: 'distinction',
    title: 'First Class with Distinction',
    org: 'Savitribai Phule Pune University(SPPU)',
    detail: 'B.E. Computer Engineering with 8.62 CGPA.',
    laurel: 'Distinction',
  },
  {
    id: 'gssoc',
    title: 'Open-Source Contributor',
    org: 'GirlScript Summer of Code 2024',
    detail: 'Contributed to open-source projects.',
    laurel: 'GSSoC 2024',
  },
];

export type Certification = { issuer: string; name: string; link: string };

export const certifications: Certification[] = [
  { issuer: 'Pentagon Space', name: 'Java Full Stack with React', link: 'https://drive.google.com/file/d/1qOZEKbutrvrTpkMZUtBbiCv7ULhPM3VY/view?usp=sharing' },
  { issuer: 'ExcelR', name: 'Java Full Stack', link: 'https://drive.google.com/file/d/1sUCWrNII29a__h8y80cNRBcCkrJVwdVU/view?usp=sharing' },
  { issuer: 'EXL & TNS India Foundation', name: 'Java and SQL Development Program', link: 'https://drive.google.com/file/d/16IVqHNj_0tzsfIeK9jeuoHwKvRvAXKi9/view?usp=sharing' },
  { issuer: 'Telusko', name: 'Java Spring Framework 6 with Spring Boot 3', link: 'https://drive.google.com/file/d/1amv7lp9u-KL_xiDtJcjojTqqcEzhZii2/view?usp=sharing' },
  { issuer: 'Postman', name: 'API Fundamentals Student Expert', link: 'https://drive.google.com/file/d/1KsNhJjKkz0ELQ0NXfgljgA9CaWQ15yuj/view?usp=sharing' },
  { issuer: 'Great Learning', name: 'DSA in Java - Intermediate', link: 'https://drive.google.com/file/d/1PcqhkWOFshwreuFeJixqURsW3l0YONhC/view?usp=sharing' },
  { issuer: 'Geekster', name: 'SQL: Basic to Advance', link: 'https://drive.google.com/file/d/1BxFShqZew_c5hM3BmE55wawUseM0ohLq/view?usp=drive_link' },
  { issuer: 'Geekster', name: 'Git and GitHub', link: 'https://drive.google.com/file/d/1SRmCjOUUZyRpUnRM7G5Oq_KGAuCXMz0z/view?usp=drive_link' },
  { issuer: 'Geekster', name: 'TypeScript for Beginners', link: 'https://drive.google.com/file/d/1fodYduNuIvvjuz8u4ifYqZfvV-f5fieZ/view?usp=sharing' },
  { issuer: 'IIIT Kota', name: 'Cyber Security and Digital Forensics', link: 'https://drive.google.com/file/d/1AdMSV60rM_p6QyhILfJcWuHfUFXNed03/view?usp=sharing' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Java is the primary language',
    skills: [
      { name: 'Java', mono: 'Jv', note: 'Primary' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'SQL', mono: 'Sq' },
      { name: 'Python', mono: 'Py' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces & the web platform',
    skills: [
      { name: 'React', mono: 'Re' },
      { name: 'HTML5', mono: 'Ht' },
      { name: 'CSS3', mono: 'Cs' },
      { name: 'Bootstrap', mono: 'Bs' },
      { name: 'ZK Framework', mono: 'Zk' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Server-side logic',
    skills: [
      { name: 'Spring Boot', mono: 'Sb' },
      { name: 'Spring MVC', mono: 'Mv' },
      { name: 'Spring Security', mono: 'Ss' },
      { name: 'Hibernate', mono: 'Hb' },
      { name: 'JPA', mono: 'Jp' },
      { name: 'REST APIs', mono: 'Ap' },
    ],
  },
  {
    id: 'infra',
    title: 'Tools',
    subtitle: 'Build, test & deploy',
    skills: [
      { name: 'Git / GitHub', mono: 'Gt' },
      { name: 'Maven', mono: 'Mn' },
      { name: 'Apache Tomcat', mono: 'Tc' },
      { name: 'Postman', mono: 'Pm' },
      { name: 'JUnit', mono: 'Ju' },
      { name: 'HikariCP', mono: 'Hk' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational',
    skills: [
      { name: 'PostgreSQL', mono: 'Pg' },
      { name: 'MySQL', mono: 'My' },
      { name: 'Oracle DB', mono: 'Or' },
    ],
  },
  {
    id: 'fundamentals',
    title: 'CS Fundamentals',
    subtitle: 'The foundations',
    skills: [
      { name: 'DSA', mono: 'Ds' },
      { name: 'OOPs', mono: 'Oo' },
      { name: 'Collections', mono: 'Co' },
      { name: 'Multithreading', mono: 'Mt' },
      { name: 'DBMS', mono: 'Db' },
      { name: 'OS', mono: 'Os' },
      { name: 'CN', mono: 'Cn' },
    ],
  },
  {
    id: 'interests',
    title: 'Interests',
    subtitle: 'Coming soon to the series',
    skills: [
      { name: 'System Design', mono: 'Sd' },
      { name: 'Microservices', mono: 'Ms' },
      { name: 'Payment Systems', mono: 'Ps' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects, certifications or achievements on the resume.
 */
const proofs: Record<string, string[]> = {
  Java: ['PayTrack', 'MediTrack', 'Telusko – Spring Boot 3', 'EXL & TNS – Java and SQL Development'],
  JavaScript: ['Geekster – JavaScript Fundamentals'],
  SQL: ['Geekster – SQL: Basic to Advance', 'EXL & TNS – Java and SQL Development'],
  React: ['PayTrack', 'MediTrack'],
  'Spring Boot': ['PayTrack', 'MediTrack', 'Telusko – Spring Boot 3'],
  'Spring MVC': ['Telusko – Spring Framework 6'],
  'Spring Security': ['PayTrack', 'MediTrack'],
  JPA: ['MediTrack'],
  'REST APIs': ['PayTrack', 'MediTrack', 'Postman API Fundamentals Student Expert'],
  'Git / GitHub': ['Geekster – Git and GitHub', 'GSSoC 2024 Contributor'],
  Postman: ['Postman API Fundamentals Student Expert'],
  PostgreSQL: ['PayTrack'],
  MySQL: ['MediTrack'],
  DSA: ['Great Learning – DSA in Java', 'LeetCode Contest – Top 6%'],
};

export const skillEvidence: Record<string, string[]> = Object.fromEntries(
  skillCategories
    .filter((c) => c.id !== 'interests')
    .flatMap((c) => c.skills)
    .map((s) => [s.name, ['Image InfoSystems', ...(proofs[s.name] ?? [])]]),
);

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Beginning',
    period: '2020 – 2021',
    synopsis: 'Building analytical foundations in Science (PCMB) at Shivjagruti Junior Science College, Nalegaon.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Foundation',
        description: 'Completed Class 12 in Science with 83.83% (First Class with Distinction) and won the inter-college GK quiz twice.',
        tags: ['PCMB', '83.83%', 'Mathematics', 'Analytical Thinking', 'Quiz Winner', 'NSS'],
        runtime: 'May 2020 – May 2021',
        palette: jade,
      },
    ],
  },
  {
    number: 2,
    title: 'Enter: Computer Engineering',
    period: '2021 – 2025',
    synopsis: 'B.E. at Keystone School of Engineering, Pune, affiliated to Savitribai Phule Pune University.',
        episodes: [
      {
        code: 'S02 E01',
        title: 'The Engineer',
        description: 'Earned a B.E. in Computer Engineering with First Class with Distinction (8.62 CGPA), building a base in DSA, Java and SQL.',
        tags: ['B.E.', 'Computer Engineering', 'DSA', 'Java', 'SQL'],
        runtime: 'Dec 2021 – Jun 2025',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'The Contributor',
        description: 'Contributed to public repositories in GirlScript Summer of Code 2024 Extended, collaborating through Git and GitHub.',
        tags: ['GSSoC 2024', 'Open Source', 'Git', 'GitHub', 'Pull Requests', 'Collaboration'],
        runtime: 'Oct – Nov 2024',
        palette: ocean,
      },
      {
        code: 'S02 E03',
        title: 'The Problem Solver',
        description: 'Solved 500+ algorithmic problems and ranked in the top 6% globally in a LeetCode contest (1,561 of 26,644+).',
        tags: ['DSA', 'LeetCode', 'Java', 'Algorithms', 'Data Structures', 'Problem Solving', 'Top 6%'],
        runtime: '500+ problems',
        palette: crimson,
      },
    ],
  },
  {
    number: 3,
    title: 'Learning to Build',
    period: '2024 – 2025',
    synopsis: 'Real projects and the first internships.',
      episodes: [
      {
        code: 'S03 E01',
        title: 'The Builder',
        description: 'Engineered PayTrack and MediTrack with Spring Boot, Spring Security and React: role-secured REST APIs, Razorpay payments and Spring Data JPA data access in MediTrack.',
        tags: ['Spring Boot', 'Spring Security', 'React', 'REST APIs', 'PostgreSQL', 'MySQL', 'JPA', 'Razorpay'],
        runtime: 'Dec 2024 – Jun 2025',
        palette: amber,
      },
      {
        code: 'S03 E02',
        title: 'The Intern',
        description: 'Built authentication and profile management at AI Variant, developed 5 Spring Boot REST APIs and 7 reusable React components, and improved page load time.',
        tags: ['React', 'Spring Boot', 'REST APIs', 'Authentication', 'Reusable Components', 'Performance'],
        runtime: 'Jul – Oct 2025',
        palette: ocean,
      },
            {
        code: 'S03 E03',
        title: 'The Clinic',
        description: 'As an intern at Vibaas Technology, helped build a healthcare web app for clinic appointment booking and management.',
        tags: ['Web App', 'Internship', 'Healthcare', 'Appointment System', 'Clinic Management'],
        runtime: 'Healthcare Web App',
        palette: jade,
      },
    ],
  },
    {
    number: 4,
    title: 'Going Professional',
    period: '2026 – Present',
    synopsis: 'Building reliable software for banking and financial services.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The Clearing House',
        description: 'Engineering CTS and ACH features at Image InfoSystems: batch and cheque entry workflows, paginated cheque grids and stronger batch validation.',
        tags: ['Java', 'ZK Framework', 'Hibernate', 'HikariCP', 'SQL', 'BFSI', 'CTS', 'ACH', 'Batch Validation'],
        runtime: 'Feb 2026 – Present',
        palette: violet,
      },
    ],
  },
  {
    number: 5,
    title: "What's Next",
    period: 'Now streaming',
    synopsis: 'Scaling from features to systems.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'The Next Chapter',
        description: 'Deepening System Design, Microservices and Payment Systems to build scalable, fault-tolerant platforms.',
        tags: ['System Design', 'Microservices', 'Payments', 'Kafka', 'Docker', 'Cloud', 'Scalability'],
        runtime: 'In production',
        palette: crimson,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Primary language', title: 'Java', detail: 'Full stack development', palette: amber },
  { label: 'The Fintech Original', title: 'PayTrack', detail: 'Spring Boot • Razorpay', palette: crimson },
  { label: 'Contest rank', title: 'Top 6%', detail: 'LeetCode Contest', palette: ocean },
  { label: 'Scholarship', title: 'NMMS Rank 13', detail: 'All Maharashtra', palette: violet },
  { label: 'Academic high', title: 'CGPA 8.62', detail: 'First Class with Distinction', palette: jade },
  { label: 'Framework', title: 'Spring Boot', detail: 'Telusko Spring Boot 3 course', palette: amber },
  { label: 'Problems solved', title: '500+', detail: 'Competitive programming', palette: crimson },
  { label: 'Open source', title: 'GSSoC 2024', detail: 'Contributor', palette: ocean },
  { label: 'Domain', title: 'Banking', detail: 'CTS & Automated Clearing House (ACH)', palette: jade },
  { label: 'Current focus', title: 'System Design', detail: 'Microservices & Payment Systems', palette: violet },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  { kicker: 'Education', title: 'B.E. · Computer Engineering', lines: ['Keystone School of Engineering, Pune', 'December 2021 – June 2025'], chips: ['CGPA 8.62'] },
  { kicker: 'Skills', title: 'Java first.', lines: ['Spring Boot, Spring Security, Hibernate, JPA', 'React, JavaScript · PostgreSQL, MySQL, Oracle DB'], chips: ['Java', 'Spring Boot', 'React', 'Hibernate', 'SQL'] },
  { kicker: 'Experience', title: 'Banking Software', lines: ['Image InfoSystems · February 2026 – Present', 'CTS & Automated Clearing House (ACH)', 'Full Stack Intern · AI Variant · 2025'] },
  { kicker: 'Projects', title: 'Two Originals', lines: ['PayTrack - Spring Boot payments with Razorpay', 'MediTrack -doctor and patient appointments'] },
  { kicker: 'Achievements', title: 'Top Moments', lines: ['Top 6% in LeetCode Contest', 'NMMS Scholar -All Maharashtra Rank 13', 'GSSoC 2024 Contributor'] },
  { kicker: 'Certified', title: 'Always Learning', lines: ['Telusko · ExcelR · Pentagon Space', 'Postman · Geekster · Great Learning'] },
  { kicker: 'Current mission', title: 'Now exploring', lines: ['System Design · Microservices · Payment Systems'] },
];

export type ProfileId = 'umesh' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'umesh',
    name: 'Umesh',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & training', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • 2024  – 2025`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 from the resume', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};