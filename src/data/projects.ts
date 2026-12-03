import type { ProjectCategoryMeta, ProjectItem } from '@/types/portfolio';

export const projectCategories: ProjectCategoryMeta[] = [
  {
    id: 'ai-ml',
    label: 'AI & ML',
    accent: 'purple',
  },
  {
    id: 'erp-systems',
    label: 'ERP Systems',
    accent: 'cyan',
  },
  {
    id: 'web-apps',
    label: 'Web Applications',
    accent: 'sky',
  },
];

export const projectsConfig: ProjectItem[] = [
  {
    id: 'organ-donor-ai',
    isFlagship: true,
    categoryId: 'ai-ml',
    title: 'Organ Donor AI — ODC Prediction System',
    tagline: 'AI-powered organ transplant compatibility scoring platform aligned with SDG 3',
    organization: 'MCA Project · Machine Learning & Full-Stack Web',
    period: 'MCA / 2025–Present',
    description:
      'Built an AI-powered Organ Donor Compatibility Prediction System that predicts donor–recipient transplant compatibility from clinical attributes such as blood group and BMI. Powered by a Flask and scikit-learn Random Forest engine connected to a responsive dark-mode React interface aligned with UN SDG 3: Good Health and Well-being.',
    features: [
      'Compatibility prediction engine built with Flask and scikit-learn (Random Forest)',
      'Processes clinical medical inputs including donor/recipient blood groups and BMI',
      'Clean dark-themed responsive UI built with React, Vite, and Tailwind CSS',
      'Aligned with UN SDG 3: Good Health and Well-being for clinical decision support',
    ],
    technologies: ['Python', 'scikit-learn', 'Random Forest', 'Flask', 'React.js', 'Tailwind CSS', 'Vite'],
    liveUrl: 'https://organ-doner.vercel.app/',
  },
  {
    id: 'college-erp-project',
    isFlagship: true,
    categoryId: 'erp-systems',
    title: 'College ERP Project',
    tagline: 'Centralized Enterprise Resource Planning platform for academic & administrative operations',
    organization: 'Academic Project · Application Development & System Design',
    period: 'BCA / 2022–2025',
    description:
      'Developed a College ERP (Enterprise Resource Planning) System to streamline academic and administrative activities. The system manages student records, attendance, courses, faculty information, and academic performance in a centralized platform—providing efficient data management, reducing manual work, and improving communication between students, faculty, and administrators.',
    features: [
      'Centralized student records and attendance management',
      'Courses and faculty information administration',
      'Academic performance tracking in one unified platform',
      'Reduces manual administrative work and streamlines communication across students, faculty, and admins',
    ],
    modules: ['Student Records', 'Attendance', 'Courses', 'Faculty', 'Performance'],
    technologies: [
      'React.js',
      'Redux',
      'Material UI',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Express.js',
      'Database Management',
    ],
    liveUrl: 'https://collage-erp-system.vercel.app/',
  },
  {
    id: 'cake-shop-website',
    categoryId: 'web-apps',
    title: 'Cake Shop Website Project',
    tagline: 'Online bakery storefront with product browsing, customer registration & order management',
    organization: 'Academic Project · Web Development & Database Management',
    period: 'BCA / 2022–2025',
    description:
      'Developed a Cake Shop Website that allows customers to browse cakes and pastries, place orders online, and manage their purchases conveniently. Built with a user-friendly interface to gain hands-on experience in web development and database management.',
    features: [
      'Browse cakes and pastries through structured product listings',
      'Customer registration and convenient purchase management',
      'Online order placement and order management workflow',
      'User-friendly frontend interface backed by database storage',
    ],
    modules: ['Product Listings', 'Customer Registration', 'Online Ordering', 'Order Management'],
    technologies: [
      'PHP',
      'MySQL',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Bootstrap',
      'Database Management',
    ],
    liveUrl: 'https://merakcakeshop.infinityfree.me/?i=1',
  },
];
