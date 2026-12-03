'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, FolderGit2, Github, Layers, Sparkles } from 'lucide-react';
import type { Dictionary } from '@/i18n/dictionaries';
import type { ProjectItem } from '@/types/portfolio';
import { projectCategories, projectsConfig } from '@/data/projects';
import { ACCENT_STYLES } from '@/styles/tokens';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';

interface ProjectsSectionProps {
  dict: Dictionary;
}

interface ProjectCardProps {
  project: ProjectItem;
  categoryLabel: string;
  accent: (typeof ACCENT_STYLES)[keyof typeof ACCENT_STYLES];
  dict: Dictionary;
  index: number;
}

function ProjectCard({ project, categoryLabel, accent, dict, index }: ProjectCardProps) {
  return (
    <motion.article
      key={project.id}
      layout
      initial={{ opacity: 0, y: 32, rotateX: 14, rotateY: index % 2 === 0 ? -7 : 7, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: false, amount: 0.14 }}
      transition={{ duration: 0.65, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      <SpotlightCard
        enableTilt
        spotlightColor={`rgba(${accent.rgb}, 0.14)`}
        className="relative glass-card rounded-2xl border border-white/10 hover:border-white/25 transition-colors"
      >
        {/* Top Gradient Line Flush With Outer Card Edge */}
        <div
          aria-hidden="true"
          className="relative h-[2px] w-full overflow-hidden"
          style={{ background: accent.gradientLine }}
        >
          {project.isFlagship && (
            <div className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white to-transparent animate-beam-sweep" />
          )}
        </div>

        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Column (7 cols): Badges, Title, Tagline, Period, Description, Tech Pills */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <div>
              {/* Category & Flagship Badges */}
              <div className="flex flex-wrap items-center gap-2 mb-3.5">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border ${accent.border} ${accent.bg} text-[11px] font-semibold ${accent.text}`}
                >
                  <Layers className="w-3 h-3" aria-hidden="true" />
                  <span>{categoryLabel}</span>
                </span>
                {project.isFlagship && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#10B981]/35 bg-[#10B981]/10 text-[11px] font-semibold text-[#34D399]">
                    <Sparkles className="w-3 h-3" aria-hidden="true" />
                    <span>{dict.projects.flagshipBadge}</span>
                  </span>
                )}
              </div>

              {/* Title, Tagline, Organization */}
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#F0F6FF]">
                {project.title}
              </h3>
              <p className={`mt-1.5 text-sm font-medium ${accent.text}`}>
                {project.tagline}
              </p>
              <p className="mt-1 text-xs text-[#8892A4]">
                {project.organization}
              </p>

              {/* Period Badge */}
              <div className="mt-4">
                <span className="inline-block px-2.5 py-1 rounded-md border border-white/10 bg-white/[0.04] text-xs font-medium text-[#8892A4]">
                  {project.period}
                </span>
              </div>

              {/* Description */}
              <p className="mt-4 text-sm text-white/75 leading-relaxed">
                {project.description}
              </p>

              {project.outcomeBadge && (
                <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-[#10B981]/30 bg-[#10B981]/[0.08] text-[11px] font-medium text-[#34D399]">
                  <Sparkles className="w-3 h-3" aria-hidden="true" />
                  <span>{project.outcomeBadge}</span>
                </div>
              )}
            </div>

            {/* Bottom Tech Pills + Optional Action Links */}
            <div>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className={`px-3 py-1 rounded-full border ${accent.border} ${accent.bg} text-[11px] font-medium ${accent.text}`}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {(project.liveUrl || project.repoUrl) && (
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border ${accent.border} ${accent.bg} text-xs font-semibold ${accent.text} hover:opacity-90 transition-opacity`}
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{dict.projects.liveDemo}</span>
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/15 bg-white/[0.04] text-xs font-semibold text-[#F0F6FF] hover:border-white/30 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{dict.projects.sourceCode}</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Column (5 cols): Elevated 3D Key Features Panel */}
          <div className="lg:col-span-5 h-full rounded-2xl border border-white/10 bg-[#080B12]/70 p-5 sm:p-6 flex flex-col justify-center [transform:translateZ(20px)]">
            <div className="flex items-center justify-between gap-2 mb-4">
              <h4 className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#8892A4]">
                {dict.projects.keyFeaturesTitle}
              </h4>
              <Sparkles className={`w-3.5 h-3.5 ${accent.text}`} aria-hidden="true" />
            </div>
            <ul className="space-y-3">
              {project.features.map((feat, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-relaxed text-[#D1D9E6]"
                >
                  <span className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${accent.dot}`} />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        </div>
      </SpotlightCard>
    </motion.article>
  );
}

export function ProjectsSection({ dict }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categoriesWithCounts = useMemo(() => {
    return projectCategories.map((cat) => ({
      ...cat,
      count: projectsConfig.filter((p) => p.categoryId === cat.id).length,
    }));
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'all') return projectsConfig;
    return projectsConfig.filter((p) => p.categoryId === selectedCategory);
  }, [selectedCategory]);

  const getCategoryMeta = (catId: string) =>
    projectCategories.find((c) => c.id === catId) ?? projectCategories[0];

  return (
    <section
      id="projects"
      className="relative z-10 py-16 md:py-24 px-4 md:px-8 lg:px-16 overflow-clip"
    >
      {/* Top Section Divider Beam */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-px bg-gradient-to-r from-transparent via-[#6366F1]/30 to-transparent"
      />

      <div className="max-w-6xl mx-auto">
        <SectionHeading
          id="projects-title"
          eyebrow={dict.projects.eyebrow}
          eyebrowIcon={<FolderGit2 className="w-3.5 h-3.5" aria-hidden="true" />}
          titlePrefix={dict.projects.titlePrefix}
          titleAccent={dict.projects.titleAccent}
          subtitle={dict.projects.subtitle}
        />

        {/* Dynamic Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
        >
          <button
            role="tab"
            type="button"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 ${
              selectedCategory === 'all' ? 'text-[#00D4FF]' : 'text-[#8892A4] hover:text-[#F0F6FF]'
            }`}
          >
            {selectedCategory === 'all' && (
              <motion.span
                layoutId="projectFilterPill"
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                className="absolute inset-0 rounded-full border border-[#00D4FF]/50 bg-[#00D4FF]/15 shadow-[0_0_16px_rgba(0,212,255,0.22)]"
              />
            )}
            {selectedCategory !== 'all' && (
              <span className="absolute inset-0 rounded-full border border-white/10 bg-[#0D1117]/75" />
            )}
            <span className="relative z-10">
              {dict.projects.allFilter} ({projectsConfig.length})
            </span>
          </button>

          {categoriesWithCounts.map((cat) => {
            const active = selectedCategory === cat.id;
            const style = ACCENT_STYLES[cat.accent];
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 ${
                  active ? style.text : 'text-[#8892A4] hover:text-[#F0F6FF]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className={`absolute inset-0 rounded-full border ${style.border} ${style.bg} ${style.glow}`}
                  />
                )}
                {!active && (
                  <span className="absolute inset-0 rounded-full border border-white/10 bg-[#0D1117]/75" />
                )}
                <span className="relative z-10">
                  {cat.label} ({cat.count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Project Cards Stack */}
        <motion.div layout className="space-y-6 [perspective:1200px]">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const catMeta = getCategoryMeta(project.categoryId);
              const style = ACCENT_STYLES[catMeta.accent];
              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  categoryLabel={catMeta.label}
                  accent={style}
                  dict={dict}
                  index={idx}
                />
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
