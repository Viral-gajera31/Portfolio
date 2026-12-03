import type { AccentTone } from '@/types/portfolio';

export const DESIGN_TOKENS = {
  colors: {
    bgPrimary: '#080B12',
    bgSecondary: '#05070F',
    bgCard: '#0D1117',
    bgHeaderGlass: 'rgba(8, 11, 18, 0.72)',
    bgDockGlass: 'rgba(12, 14, 22, 0.78)',
    bgCardGlass: 'rgba(14, 19, 31, 0.65)',
    cyan: '#00D4FF',
    indigo: '#6366F1',
    sky: '#38BDF8',
    lavender: '#818CF8',
    purple: '#8B5CF6',
    emerald: '#10B981',
    pink: '#F472B6',
    amber: '#F59E0B',
    textPrimary: '#F0F6FF',
    textSecondary: 'rgba(255, 255, 255, 0.72)',
    textMuted: 'rgba(240, 246, 255, 0.55)',
    slate: '#8892A4',
  },
  layout: {
    maxWidth: '1280px',
    headerHeight: '65px',
    headerBlur: '20px',
    headerSaturate: '1.6',
  },
} as const;

export const ACCENT_STYLES: Record<
  AccentTone,
  {
    hex: string;
    rgb: string;
    text: string;
    border: string;
    bg: string;
    dot: string;
    glow: string;
    gradientLine: string;
  }
> = {
  cyan: {
    hex: '#00D4FF',
    rgb: '0, 212, 255',
    text: 'text-[#00D4FF]',
    border: 'border-[#00D4FF]/30',
    bg: 'bg-[#00D4FF]/[0.08]',
    dot: 'bg-[#00D4FF]',
    glow: 'shadow-[0_0_16px_rgba(0,212,255,0.28)]',
    gradientLine: 'linear-gradient(90deg, rgb(0, 212, 255), rgba(0, 212, 255, 0.25), transparent)',
  },
  sky: {
    hex: '#38BDF8',
    rgb: '56, 189, 248',
    text: 'text-[#38BDF8]',
    border: 'border-[#38BDF8]/30',
    bg: 'bg-[#38BDF8]/[0.08]',
    dot: 'bg-[#38BDF8]',
    glow: 'shadow-[0_0_16px_rgba(56,189,248,0.28)]',
    gradientLine: 'linear-gradient(90deg, rgb(56, 189, 248), rgba(56, 189, 248, 0.25), transparent)',
  },
  indigo: {
    hex: '#6366F1',
    rgb: '99, 102, 241',
    text: 'text-[#6366F1]',
    border: 'border-[#6366F1]/35',
    bg: 'bg-[#6366F1]/[0.08]',
    dot: 'bg-[#6366F1]',
    glow: 'shadow-[0_0_16px_rgba(99,102,241,0.28)]',
    gradientLine: 'linear-gradient(90deg, rgb(99, 102, 241), rgba(99, 102, 241, 0.25), transparent)',
  },
  lavender: {
    hex: '#818CF8',
    rgb: '129, 140, 248',
    text: 'text-[#818CF8]',
    border: 'border-[#818CF8]/35',
    bg: 'bg-[#818CF8]/[0.08]',
    dot: 'bg-[#818CF8]',
    glow: 'shadow-[0_0_16px_rgba(129,140,248,0.28)]',
    gradientLine: 'linear-gradient(90deg, rgb(129, 140, 248), rgba(129, 140, 248, 0.25), transparent)',
  },
  purple: {
    hex: '#8B5CF6',
    rgb: '139, 92, 246',
    text: 'text-[#8B5CF6]',
    border: 'border-[#8B5CF6]/35',
    bg: 'bg-[#8B5CF6]/[0.08]',
    dot: 'bg-[#8B5CF6]',
    glow: 'shadow-[0_0_16px_rgba(139,92,246,0.28)]',
    gradientLine: 'linear-gradient(90deg, rgb(139, 92, 246), rgba(139, 92, 246, 0.25), transparent)',
  },
  emerald: {
    hex: '#10B981',
    rgb: '16, 185, 129',
    text: 'text-[#10B981]',
    border: 'border-[#10B981]/30',
    bg: 'bg-[#10B981]/[0.08]',
    dot: 'bg-[#10B981]',
    glow: 'shadow-[0_0_16px_rgba(16,185,129,0.28)]',
    gradientLine: 'linear-gradient(90deg, rgb(16, 185, 129), rgba(16, 185, 129, 0.25), transparent)',
  },
  pink: {
    hex: '#F472B6',
    rgb: '244, 114, 182',
    text: 'text-[#F472B6]',
    border: 'border-[#F472B6]/30',
    bg: 'bg-[#F472B6]/[0.08]',
    dot: 'bg-[#F472B6]',
    glow: 'shadow-[0_0_16px_rgba(244,114,182,0.28)]',
    gradientLine: 'linear-gradient(90deg, rgb(244, 114, 182), rgba(244, 114, 182, 0.25), transparent)',
  },
  amber: {
    hex: '#F59E0B',
    rgb: '245, 158, 11',
    text: 'text-[#F59E0B]',
    border: 'border-[#F59E0B]/30',
    bg: 'bg-[#F59E0B]/[0.08]',
    dot: 'bg-[#F59E0B]',
    glow: 'shadow-[0_0_16px_rgba(245,158,11,0.28)]',
    gradientLine: 'linear-gradient(90deg, rgb(245, 158, 11), rgba(245, 158, 11, 0.25), transparent)',
  },
};
