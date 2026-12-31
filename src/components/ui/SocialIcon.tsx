import type { LucideIcon } from 'lucide-react';
import { Github, Globe, Instagram, Linkedin, Mail } from 'lucide-react';
import type { SocialLink } from '@/types/portfolio';

const SOCIAL_ICONS: Record<SocialLink['id'], LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  email: Mail,
  website: Globe,
  x: Globe,
};

interface SocialIconProps {
  id: SocialLink['id'];
  className?: string;
}

/**
 * Renders the icon matching a configured social profile ID.
 */
export function SocialIcon({ id, className = 'w-4 h-4' }: SocialIconProps) {
  const Icon = SOCIAL_ICONS[id] ?? Globe;
  return <Icon className={className} aria-hidden="true" />;
}
