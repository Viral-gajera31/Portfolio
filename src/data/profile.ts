import type { ProfileConfig } from '@/types/portfolio';

export const profileConfig: ProfileConfig = {
  firstName: 'Viral',
  lastName: 'Gajera',
  fullName: 'Viral Gajera',
  monogram: 'V',
  greeting: "Hi, I'm",
  availabilityBadge: 'Open to Software Engineering & AI Opportunities',
  roles: [
    'Web & Software Developer',
    'React.js & Next.js Builder',
    'AI & ML Explorer',
    'Database & System Designer',
  ],
  heroSummary:
    'A technology-driven developer and adaptable problem-solver focused on building clean web interfaces, structured databases, and practical software applications while growing through real-world engineering work.',
  atAGlance: {
    title: 'AT A GLANCE',
    items: [
      {
        icon: 'location',
        label: 'Based in',
        value: 'Bangalore, Karnataka',
      },
      {
        icon: 'education',
        label: 'Studying',
        value: 'MCA · PES University',
      },
      {
        icon: 'briefcase',
        label: 'Core Stack',
        value: 'React.js · JavaScript · MySQL · MongoDB',
      },
    ],
    footnote:
      'Open to internships & entry-level roles in software and web development',
  },
  about: {
    headlinePrefix: 'Engineering reliable',
    headlineAccent: 'interfaces & data flows',
    subtitle:
      'Building clean web applications, structured databases, and practical AI-assisted solutions.',
    designation: 'Software & Web Developer',
    paragraphs: [
      "I don't think good software starts with syntax—it starts with a real problem worth solving.",
      "Hey, I'm Viral Gajera an MCA student at PES University -Bengaluru, driven by curiosity and a hands-on passion for technology. Whether building structured ERP platforms and responsive web interfaces or exploring databases, AI & LLMs, ethical hacking, and digital forensics, I enjoy turning curiosity into practical engineering skills.",
      "For me, code isn't just about knowing tools—it's how clear thinking becomes useful, dependable software.",
    ],
    stats: [
      { value: '3', label: 'Academic projects' },
      { value: '30+', label: 'Tech & dev tools' },
      { value: '3', label: 'Languages spoken' },
      { value: 'Open', label: 'To internships & IT roles' },
    ],
    availabilityCard: {
      title: 'Current Focus',
      points: [
        'Pursuing MCA coursework at PES University alongside hands-on software & AI builds',
        'Designing clean schemas & data flows across PostgreSQL, MySQL & MongoDB',
        'Exploring practical AI applications, ethical hacking & digital forensics',
      ],
    },
    areasOfInterest: [
      'Web Development',
      'Database Design',
      'AI & ML',
      'Digital Forensics',
      'Ethical Hacking',
    ],
    hobbies: ['UI Prototyping', 'New Frameworks', 'Problem Solving'],
  },
  contact: {
    email: 'gajeraviral1223@gmail.com',
    phonePlaceholder: '+91 9925786408',
    location: 'Bangalore, Karnataka',
    availabilityNote:
      'Open to software engineering internships, entry-level full-stack web roles, and collaborative AI/web projects.',
    jurisdiction: 'India (Bangalore, Karnataka / Surat, Gujarat)',
  },
  assets: {
    heroBackground: '/images/hero-placeholder.svg',
    avatarImage: '/images/viral-avatar-poster.jpg',
    cvPdfPath: '/Viral-Gajera-CV.pdf',
    cvFileName: 'Viral-Gajera-CV.pdf',
  },
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/Viral-gajera31',
      handle: '@Viral-gajera31',
      isPlaceholder: false,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/viral-gajera-88aa93341/',
      handle: 'viral-gajera',
      isPlaceholder: false,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      href: 'https://www.instagram.com/virl_gajera/',
      handle: '@virl_gajera',
      isPlaceholder: false,
    },
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:gajeraviral1223@gmail.com',
      handle: 'gajeraviral1223@gmail.com',
      isPlaceholder: false,
    },
  ],
};
