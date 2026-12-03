export interface Dictionary {
  nav: {
    about: string;
    skills: string;
    experience: string;
    projects: string;
    contact: string;
    cv: string;
    dockWork: string;
  };
  hero: {
    viewProjects: string;
    downloadCv: string;
    scroll: string;
  };
  about: {
    eyebrow: string;
    quickFactsTitle: string;
    areasTitle: string;
    languagesTitle: string;
    hobbiesTitle: string;
    labels: {
      location: string;
      focus: string;
      education: string;
      availability: string;
      email: string;
    };
  };
  skills: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
  };
  experience: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
    currentBadge: string;
  };
  projects: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
    allFilter: string;
    flagshipBadge: string;
    keyFeaturesTitle: string;
    techStackTitle: string;
    liveDemo: string;
    sourceCode: string;
  };
  cta: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    description: string;
    primaryButton: string;
    secondaryButton: string;
  };
  contact: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
    emailLabel: string;
    phoneLabel: string;
    locationLabel: string;
    profilesLabel: string;
    availabilityLabel: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submit: string;
      sending: string;
      privacyHint: string;
      privacyLink: string;
      successToast: string;
      errorToast: string;
      validationError: string;
    };
  };
  footer: {
    bannerTitlePrefix: string;
    bannerTitleAccent: string;
    bannerSubtitle: string;
    sectionsTitle: string;
    elsewhereTitle: string;
    languagesTitle: string;
    techCreditsTitle: string;
    legalNotice: string;
    privacyPolicy: string;
    allRightsReserved: string;
    backToTop: string;
  };
  legal: {
    backHome: string;
    privacyTitle: string;
    privacyUpdated: string;
    imprintTitle: string;
  };
}

export const dictionary: Dictionary = {
  nav: {
    about: 'About',
    skills: 'Skills',
    experience: 'Experience',
    projects: 'Projects',
    contact: 'Contact',
    cv: 'CV',
    dockWork: 'Work',
  },
  hero: {
    viewProjects: 'View projects',
    downloadCv: 'Download CV (PDF)',
    scroll: 'SCROLL',
  },
  about: {
    eyebrow: 'ABOUT ME',
    quickFactsTitle: 'Quick facts',
    areasTitle: 'Areas of interest',
    languagesTitle: 'Languages',
    hobbiesTitle: 'Outside of work',
    labels: {
      location: 'Location',
      focus: 'Target Role',
      education: 'Education',
      availability: 'Availability',
      email: 'Email',
    },
  },
  skills: {
    eyebrow: 'SKILLS',
    titlePrefix: 'Technical',
    titleAccent: 'stack',
    subtitle:
      'Technologies, tools, and strengths I learn and build with.',
  },
  experience: {
    eyebrow: 'JOURNEY',
    titlePrefix: 'Academic &',
    titleAccent: 'project milestones',
    subtitle:
      'Higher Secondary schooling, BCA & MCA milestones, and hands-on system development.',
    currentBadge: 'CURRENT',
  },
  projects: {
    eyebrow: 'PROJECTS',
    titlePrefix: 'Selected',
    titleAccent: 'projects',
    subtitle:
      'AI & machine learning, ERP systems, and web development projects built across BCA and MCA studies.',
    allFilter: 'All',
    flagshipBadge: 'Flagship',
    keyFeaturesTitle: 'KEY FEATURES',
    techStackTitle: 'Languages & Tech Used',
    liveDemo: 'Live demo',
    sourceCode: 'Code on GitHub',
  },
  cta: {
    eyebrow: 'OPPORTUNITIES · COLLABORATION',
    titlePrefix: 'Looking for a motivated',
    titleAccent: 'software & web developer',
    description:
      'Eager to apply my knowledge across modern software development and database systems, gain practical industry experience, and grow as an IT professional.',
    primaryButton: 'Get in touch',
    secondaryButton: 'Download CV',
  },
  contact: {
    eyebrow: 'CONTACT',
    titlePrefix: "Let's",
    titleAccent: 'talk',
    subtitle:
      'Open to opportunities and engineering collaborations. Send a message directly via the form below.',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    locationLabel: 'Location',
    profilesLabel: 'Profiles',
    availabilityLabel: 'Availability',
    form: {
      nameLabel: 'Your name',
      namePlaceholder: 'Jane Smith',
      emailLabel: 'Email address',
      emailPlaceholder: 'jane@company.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Role enquiry / collaboration',
      messageLabel: 'Message',
      messagePlaceholder: 'Tell me about the role, team, or project...',
      submit: 'Send message',
      sending: 'Sending...',
      privacyHint: 'Messages are validated server-side and delivered directly to my inbox.',
      privacyLink: 'Privacy policy',
      successToast: 'Message sent successfully. Thank you for reaching out!',
      errorToast: 'Unable to send message right now. Please email directly.',
      validationError: 'Please review the highlighted fields before sending.',
    },
  },
  footer: {
    bannerTitlePrefix: 'Ready to collaborate on',
    bannerTitleAccent: 'software & product engineering',
    bannerSubtitle:
      "Send a message or download my CV — I'd be glad to connect and discuss how I can contribute.",
    sectionsTitle: 'SECTIONS',
    elsewhereTitle: 'ELSEWHERE',
    languagesTitle: 'LANGUAGES',
    techCreditsTitle: 'THIS SITE',
    legalNotice: 'Legal notice',
    privacyPolicy: 'Privacy policy',
    allRightsReserved: 'All rights reserved',
    backToTop: 'Scroll to top',
  },
  legal: {
    backHome: 'Back to portfolio',
    privacyTitle: 'Privacy Policy',
    privacyUpdated: 'Template · Update with your jurisdiction details',
    imprintTitle: 'Legal Notice',
  },
};
