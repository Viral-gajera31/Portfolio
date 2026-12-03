import type { Metadata } from 'next';
import { dictionary } from '@/i18n/dictionaries';
import { profileConfig } from '@/data/profile';
import { PortfolioView } from '@/components/PortfolioView';

export const metadata: Metadata = {
  title: `${profileConfig.fullName} — Software & Web Developer`,
  description: profileConfig.heroSummary,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: `${profileConfig.fullName} — Software & Web Developer`,
    description: profileConfig.heroSummary,
    type: 'website',
    locale: 'en',
  },
};

export default function HomePage() {
  return <PortfolioView dict={dictionary} />;
}
