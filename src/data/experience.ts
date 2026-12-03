import type { ExperienceItem } from '@/types/portfolio';

/**
 * Academic and practical engineering milestones directly from Viral Gajera's resume.
 * No corporate employment history is fabricated.
 */
export const experienceConfig: ExperienceItem[] = [
  {
    id: 'milestone-mca-pes',
    isCurrent: true,
    employmentType: 'Postgraduate Studies · Pursuing',
    role: 'Masters of Computer Applications (MCA)',
    company: 'PES University',
    period: '2025 – Present',
    location: 'Bangalore, Karnataka',
    summary:
      'Pursuing Master of Computer Applications (MCA) at PES University, Bengaluru, with a focus on core computer science and practical IT readiness.',
    highlights: [],
    learned: {
      title: 'What I Learned',
      summary:
        'Studied intermediate Python for data and ML workflows alongside data structures, algorithm design, operating system concepts, and software engineering principles. Also gained conceptual and introductory hands-on exposure to Enterprise Java, AI & machine learning, network security, ethical hacking, and digital forensics.',
    },
    technologiesTitle: 'Topics & Skills Learned',
    technologies: [
      'Python (Data & ML)',
      'Java Enterprise',
      'DSA & AAD',
      'Operating Systems',
      'Software Engineering',
      'AI & ML',
      'Cybersecurity Fundamentals',
      'Ethical Hacking Basics',
      'Network Security',
      'Digital Forensics',
    ],
    accent: 'cyan',
  },
  {
    id: 'milestone-bca-vnsgu',
    employmentType: 'Undergraduate Studies · Completed',
    role: 'Bachelor of Computer Applications (BCA)',
    company: 'VNSGU',
    period: '2022 – 2025',
    location: 'Surat, Gujarat',
    summary:
      'Completed Bachelor of Computer Applications (BCA) at VNSGU, Surat, building foundational skills in web development, database management, and core programming.',
    highlights: [],
    learned: {
      title: 'What I Learned',
      summary:
        'Studied frontend web development with HTML5, CSS3, JavaScript, and React.js along with database querying and schema design using SQL, MySQL, and MongoDB. Also learned foundational Python basics through largely conceptual study and introductory practical coding.',
    },
    technologiesTitle: 'Topics & Skills Learned',
    technologies: [
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
      'React.js',
      'SQL',
      'MySQL',
      'MongoDB',
      'Python Basics',
    ],
    accent: 'indigo',
  },
  {
    id: 'milestone-hsc-ashadeep',
    employmentType: 'Higher Secondary · Commerce',
    role: 'Higher Secondary (12th · Commerce)',
    company: 'Ashadeep Group of Schools',
    period: 'March 2022',
    location: 'Surat, Gujarat',
    summary:
      'Completed Higher Secondary (12th Commerce) at Ashadeep Group of Schools in Surat, Gujarat with 72%.',
    highlights: [],
    technologies: [],
    accent: 'sky',
  },
];
