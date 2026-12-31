export type AccentTone = 'cyan' | 'sky' | 'indigo' | 'lavender' | 'purple' | 'emerald' | 'pink' | 'amber';

export interface SocialLink {
  id: 'github' | 'linkedin' | 'instagram' | 'email' | 'website' | 'x';
  label: string;
  href: string;
  handle?: string;
  isPlaceholder?: boolean;
}

export interface ProfileConfig {
  firstName: string;
  lastName: string;
  fullName: string;
  monogram: string;
  greeting: string;
  availabilityBadge: string;
  roles: string[];
  heroSummary: string;
  atAGlance: {
    title: string;
    items: Array<{
      label: string;
      value: string;
      icon: 'location' | 'education' | 'briefcase';
    }>;
    footnote: string;
  };
  about: {
    headlinePrefix: string;
    headlineAccent: string;
    subtitle: string;
    designation: string;
    paragraphs: string[];
    stats: Array<{
      value: string;
      label: string;
    }>;
    availabilityCard: {
      title: string;
      points: string[];
    };
    areasOfInterest: string[];
    hobbies: string[];
  };
  contact: {
    email: string;
    phonePlaceholder: string;
    location: string;
    availabilityNote: string;
    jurisdiction: string;
  };
  assets: {
    heroBackground: string;
    avatarImage: string;
    cvPdfPath: string;
    cvFileName: string;
  };
  socials: SocialLink[];
}

export interface SkillCategory {
  id: string;
  label: string;
  accent: AccentTone;
  icon: 'brain' | 'layout' | 'server' | 'briefcase' | 'database' | 'cloud' | 'shield';
  items: string[];
}

export interface SkillsConfig {
  marqueeItems: Array<{ name: string; tone: AccentTone }>;
  categories: SkillCategory[];
}

export interface ExperienceItem {
  id: string;
  isCurrent?: boolean;
  isPlaceholder?: boolean;
  employmentType: string;
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  learned?: {
    title: string;
    summary: string;
  };
  technologiesTitle?: string;
  technologies: string[];
  accent: AccentTone;
}

export interface ProjectCategoryMeta {
  id: string;
  label: string;
  accent: AccentTone;
}

export interface ProjectItem {
  id: string;
  isFlagship?: boolean;
  isPlaceholder?: boolean;
  categoryId: string;
  title: string;
  tagline: string;
  organization: string;
  period: string;
  description: string;
  features: string[];
  modules?: string[];
  outcomeBadge?: string;
  collaboratorBadge?: string;
  technologies: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface LanguageProficiency {
  id: string;
  name: string;
  level: string;
  percentage: number;
  accent: AccentTone;
}
