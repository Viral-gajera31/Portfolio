
'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { toast } from 'sonner';
import {
  Briefcase,
  Code2,
  Copy,
  Download,
  FolderGit2,
  Mail,
  Search,
  User,
  X,
} from 'lucide-react';
import type { Dictionary } from '@/i18n/dictionaries';
import { profileConfig } from '@/data/profile';

interface CommandPaletteProps {
  dict: Dictionary;
  open: boolean;
  onClose: () => void;
}

interface CommandAction {
  id: string;
  label: string;
  group: string;
  icon: React.ReactNode;
  shortcut?: string;
  onSelect: () => void;
}

export function CommandPalette({ dict, open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const scrollTo = (id: string) => {
    onClose();
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = (window as unknown as { lenis?: { scrollTo: (t: HTMLElement, o?: { offset?: number }) => void } }).lenis;
    if (lenis) {
      lenis.scrollTo(el, { offset: -64 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileConfig.contact.email);
      toast.success(`Copied email: ${profileConfig.contact.email}`);
    } catch {
      toast.info(profileConfig.contact.email);
    }
    onClose();
  };

  const actions: CommandAction[] = [
    {
      id: 'nav-about',
      label: dict.nav.about,
      group: 'Navigate',
      icon: <User className="w-4 h-4 text-[#00D4FF]" />,
      onSelect: () => scrollTo('about'),
    },
    {
      id: 'nav-skills',
      label: dict.nav.skills,
      group: 'Navigate',
      icon: <Code2 className="w-4 h-4 text-[#38BDF8]" />,
      onSelect: () => scrollTo('skills'),
    },
    {
      id: 'nav-experience',
      label: dict.nav.experience,
      group: 'Navigate',
      icon: <Briefcase className="w-4 h-4 text-[#818CF8]" />,
      onSelect: () => scrollTo('experience'),
    },
    {
      id: 'nav-projects',
      label: dict.nav.projects,
      group: 'Navigate',
      icon: <FolderGit2 className="w-4 h-4 text-[#00D4FF]" />,
      onSelect: () => scrollTo('projects'),
    },
    {
      id: 'nav-contact',
      label: dict.nav.contact,
      group: 'Navigate',
      icon: <Mail className="w-4 h-4 text-[#00D4FF]" />,
      onSelect: () => scrollTo('contact'),
    },
    {
      id: 'act-copy-email',
      label: 'Copy email address',
      group: 'Quick Actions',
      icon: <Copy className="w-4 h-4 text-[#00D4FF]" />,
      shortcut: 'E',
      onSelect: () => void copyEmail(),
    },
    {
      id: 'act-cv',
      label: dict.hero.downloadCv,
      group: 'Quick Actions',
      icon: <Download className="w-4 h-4 text-[#38BDF8]" />,
      onSelect: () => {
        const link = document.createElement('a');
        link.href = profileConfig.assets.cvPdfPath;
        link.download = profileConfig.assets.cvFileName;
        link.click();
        onClose();
      },
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-start justify-center pt-24 px-4 bg-[#05070F]/75 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-[#00D4FF]/30 bg-[#0D1117]/95 shadow-[0_24px_80px_rgba(0,0,0,0.75),0_0_30px_rgba(0,212,255,0.12)] overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
              <Search className="w-4 h-4 text-[#00D4FF] shrink-0" aria-hidden="true" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section or run action..."
                className="w-full bg-transparent text-sm text-[#F0F6FF] placeholder:text-[#8892A4] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="p-1 rounded-lg text-[#8892A4] hover:text-[#F0F6FF] hover:bg-white/[0.06]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-xs text-[#8892A4]">
                  No matching commands found.
                </p>
              ) : (
                filtered.map((action) => (
                  <button
                    key={action.id}
                    type="button"
                    onClick={action.onSelect}
                    className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left text-xs sm:text-sm text-[#D1D9E6] hover:bg-[#00D4FF]/10 hover:text-[#F0F6FF] transition-colors"
                  >
                    <span className="flex items-center gap-3">
                      {action.icon}
                      <span>{action.label}</span>
                    </span>
                    <span className="text-[10px] uppercase tracking-wider text-[#8892A4] border border-white/10 px-2 py-0.5 rounded-md">
                      {action.shortcut ?? action.group}
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
