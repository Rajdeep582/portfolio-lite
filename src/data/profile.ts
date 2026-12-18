/**
 * Verified profile data — single source of truth.
 * Only facts supplied by Rajdeep. Unknown items stay empty/null and are hidden or
 * rendered as labelled placeholders — never invented.
 */
export type Tint = 'accent' | 'ochre' | 'clay' | 'sage';
export type IconName =
  | 'cloud' | 'layers' | 'network' | 'shield' | 'cap' | 'arrow-up-right'
  | 'mail' | 'profile' | 'code' | 'pin' | 'download' | 'copy' | 'arrow-up';

export const person = {
  name: { first: 'Rajdeep', last: 'Biswas' },
  role: 'Advanced Associate Software Engineer',
  company: 'Accenture',
  location: 'Kolkata, India',
  summary:
    'Software engineer working across Salesforce, full-stack and generative AI — building toward solution architecture: systems first, code where it counts.',
} as const;

export const contact = {
  email: 'brajdeep029@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rajdeep-biswas-/',
  linkedinHandle: 'rajdeep-biswas-',
  /** PENDING — set to '/resume.pdf' once the PDF is placed in /public. Hidden while null. */
  resume: null as string | null,
};

export const about = {
  paragraphs: [
    "I'm a software engineer from Kolkata with a B.Tech in Computer Science & Engineering (AI & ML) from Brainware University, class of 2025.",
    'My foundation is Java — from core and Advanced Java to Spring and Spring Boot — complemented by JavaScript across React, Node.js and Express. I build REST APIs, model data in PostgreSQL, MySQL and MongoDB, and test what I ship with Postman and Playwright.',
    "Through my AI & ML specialisation I've built machine learning and generative AI projects, and I keep both in my everyday toolkit.",
    "Problem solving keeps me sharp — 340+ LeetCode problems and a HackerRank Gold badge in Java. Alongside that, I'm actively learning cybersecurity: ethical hacking, network security and Linux.",
    "Where I'm heading is solution architecture — favouring configuration and systems thinking over writing code for its own sake.",
  ],
  tags: [
    'Solution architecture', 'Systems thinking', 'Full-stack', 'Backend engineering', 'REST APIs',
    'Generative AI', 'Machine learning', 'Problem solving', 'API & E2E testing', 'Cybersecurity (learning)',
  ],
  /** PENDING — import the portrait here once provided. Hidden while null (no placeholder portrait). */
  photo: null as string | null,
};

export interface Capability { title: string; body: string; icon: IconName; tint: Tint }

export const capabilities: Capability[] = [
  { title: 'Salesforce Developer', body: 'Specialising in the Agentforce Revenue Management System on the Salesforce platform.', icon: 'cloud', tint: 'accent' },
  { title: 'Full-stack development', body: 'Java and Spring Boot back ends, React and Node.js front to back, REST APIs.', icon: 'layers', tint: 'ochre' },
  { title: 'AI / ML & GenAI', body: 'Machine learning and generative AI projects, grounded in an AI & ML specialisation.', icon: 'network', tint: 'clay' },
  { title: 'Cybersecurity (learning)', body: 'Actively learning ethical hacking, network security and security fundamentals on Linux.', icon: 'shield', tint: 'sage' },
];

export interface Role {
  title: string;
  /** ISO date (YYYY-MM-DD). */
  start: string;
  /** ISO date, or null = Present. */
  end: string | null;
  current: boolean;
  points: string[];
}
export interface Company {
  name: string;
  monogram: string;
  employment: string;
  location: string;
  roles: Role[]; // newest first (LinkedIn order)
}

/** Newest company first. Earlier roles: PENDING — add below in reverse-chronological order. */
export const experience: Company[] = [
  {
    name: 'Accenture',
    monogram: 'A',
    employment: 'Full-time',
    location: 'Kolkata, India',
    roles: [
      {
        title: 'Advanced Associate Software Engineer',
        start: '2026-12-11',
        end: null,
        current: true,
        points: ['Primary technology stream: Agentforce Revenue Management System'],
      },
    ],
  },
];

export interface Education {
  institution: string;
  qualification: string;
  detail?: string;
  board?: string;
  period: string;
  result: { label: string; value: string };
}

/** Reverse-chronological. */
export const education: Education[] = [
  {
    institution: 'Brainware University',
    qualification: 'Bachelor of Technology (B.Tech)',
    detail: 'Computer Science & Engineering (Artificial Intelligence & Machine Learning)',
    period: '2021 – Jul 2025',
    result: { label: 'CGPA', value: '7.86' },
  },
  {
    institution: "New Barrackpore Colony Boys' High School",
    qualification: 'Higher Secondary (Class XII)',
    board: 'WBCHSE',
    period: 'Jun 2021',
    result: { label: 'Marks', value: '78.21%' },
  },
  {
    institution: "New Barrackpore Colony Boys' High School",
    qualification: 'Secondary (Class X)',
    board: 'WBBSE',
    period: 'May 2019',
    result: { label: 'Marks', value: '79.81%' },
  },
];

export interface SkillGroup { title: string; tint: Tint; items: string[]; note?: string }

export const skills: SkillGroup[] = [
  { title: 'Programming languages', tint: 'accent', items: ['Java', 'Python', 'C', 'JavaScript'] },
  { title: 'Frameworks & technologies', tint: 'ochre', items: ['Spring', 'Spring Boot', 'Advanced Java', 'React', 'Node.js', 'Express.js', 'MEAN stack'] },
  { title: 'Databases', tint: 'clay', items: ['PostgreSQL', 'MongoDB', 'MongoDB Atlas', 'MySQL', 'SQL'] },
  { title: 'AI & machine learning', tint: 'sage', items: ['Artificial intelligence', 'Machine learning', 'Generative AI', 'AI model development', 'GenAI project development'] },
  { title: 'Developer tools & testing', tint: 'accent', items: ['Git & GitHub', 'Postman', 'Docker', 'Playwright', 'API testing', 'End-to-end (E2E) testing'] },
  { title: 'Operating systems & cybersecurity', tint: 'ochre', items: ['Linux', 'Cybersecurity', 'Ethical hacking', 'Network security', 'Security fundamentals'], note: 'Cybersecurity: currently learning' },
  { title: 'Additional experience', tint: 'clay', items: ['Full-stack development', 'Backend development', 'Frontend development', 'REST API development'] },
];

export interface Achievement { value: string; label: string; source: string; detail: string; tint: Tint; href: string; handle: string }

export const achievements: Achievement[] = [
  { value: '340+', label: 'Problems solved', source: 'LeetCode', handle: 'Kiyotaka_Ayanokoji_01', tint: 'accent', href: 'https://leetcode.com/u/Kiyotaka_Ayanokoji_01/',
    detail: 'Regular practice in data structures and algorithms — the habit behind how I break problems down and write efficient code.' },
  { value: 'Gold', label: 'Java badge', source: 'HackerRank', handle: 'Rajdeep_01', tint: 'ochre', href: 'https://www.hackerrank.com/profile/Rajdeep_01',
    detail: "Earned in HackerRank's Java domain by solving Java challenges — core language, object-oriented design and the standard library." },
];

export interface Certification { name: string; issuer: string; year: string; url?: string }

/** PENDING — section hidden while empty (no placeholder credentials). */
export const certifications: Certification[] = [];
