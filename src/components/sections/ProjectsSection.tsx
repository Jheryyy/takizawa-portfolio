'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Eye } from 'lucide-react';
import { ProjectCategory, ProjectItem } from '@/types/portfolio';
import { projectsData } from '@/data/portfolio-data';
import { fetchAllProjects } from '@/lib/projects';
import Magnetic from '@/components/ui/Magnetic';
import { updateSpotlightPos } from '@/lib/utils';

const ProjectDetailModal = dynamic(
  () => import('@/components/ui/ProjectDetailModal').then((mod) => mod.ProjectDetailModal),
  { ssr: false }
);

interface ProjectsSectionProps {
  selectedCategory: ProjectCategory | 'All';
  onSelectCategory: (category: ProjectCategory | 'All') => void;
  onSelectProject?: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: { label: string; value: ProjectCategory | 'All' }[] = [
  { label: 'All Works', value: 'All' },
  { label: 'Frontend Web', value: 'Frontend Web' },
  { label: 'UI/UX Design', value: 'UI/UX Case Study' },
  { label: 'Fullstack', value: 'Fullstack' },
];

export function ProjectsSection({
  selectedCategory,
  onSelectCategory,
}: ProjectsSectionProps) {
  const [allProjects, setAllProjects] = useState<ProjectItem[]>(projectsData);
  const [activeProjectId, setActiveProjectId] = useState<string>(projectsData[0]?.id ?? '');
  const [selectedModalProject, setSelectedModalProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchAllProjects().then((data) => {
      if (!cancelled && data.length > 0) {
        setAllProjects(data);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredProjects = useMemo(
    () =>
      selectedCategory === 'All'
        ? allProjects
        : allProjects.filter((p) => p.category === selectedCategory),
    [allProjects, selectedCategory]
  );

  const activeProject = useMemo(
    () =>
      filteredProjects.find((p) => p.id === activeProjectId) ??
      filteredProjects[0] ??
      null,
    [filteredProjects, activeProjectId]
  );

  const selectedModalIndex = selectedModalProject
    ? filteredProjects.findIndex((p) => p.id === selectedModalProject.id)
    : -1;
  const hasNextModal = selectedModalIndex >= 0 && selectedModalIndex < filteredProjects.length - 1;
  const hasPrevModal = selectedModalIndex > 0;

  return (
    <section
      id="projects"
      className="relative w-full max-w-[1360px] mx-auto px-6 sm:px-8 lg:px-10 py-14 sm:py-20 scroll-mt-24 select-none"
    >
      {/* Header & Category Filter */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-8 sm:pb-10 border-b border-hairline">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <p className="text-primary font-mono text-xs font-semibold uppercase tracking-wider">
              Selected Works &bull; {filteredProjects.length} Projects
            </p>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-neutral-950 dark:text-white">
            Engineered for Impact
          </h2>
        </div>

        <div
          role="group"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap gap-1 p-1 rounded-full bg-surface border border-hairline self-start lg:self-auto"
        >
          {FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onSelectCategory(opt.value)}
              aria-pressed={selectedCategory === opt.value}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === opt.value
                  ? 'bg-primary font-bold shadow-xs'
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-primary'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      {filteredProjects.length === 0 ? (
        <div className="mt-8 p-12 rounded-3xl bg-surface border border-hairline text-center text-sm text-neutral-500 dark:text-neutral-400">
          Belum ada proyek pada kategori ini.
        </div>
      ) : (
        <div className="mt-8 lg:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Clean Editorial Index List */}
          <div className="lg:col-span-6 divide-y divide-hairline border-b border-hairline">
            {filteredProjects.map((project) => {
              const isActive = activeProject?.id === project.id;

              return (
                <div key={project.id} className="py-1.5">
                  <button
                    type="button"
                    onMouseEnter={() => setActiveProjectId(project.id)}
                    onFocus={() => setActiveProjectId(project.id)}
                    onClick={() => setActiveProjectId(project.id)}
                    aria-expanded={isActive}
                    className={`group w-full text-left px-4 py-4 sm:py-5 rounded-2xl transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer ${
                      isActive
                        ? 'bg-surface border border-hairline shadow-xs'
                        : 'border border-transparent hover:bg-surface/60'
                    }`}
                  >
                    <div className="flex items-start gap-4 min-w-0">
                      <span
                        className={`font-mono text-xs sm:text-sm font-bold pt-1 shrink-0 transition-colors ${
                          isActive
                            ? 'text-primary'
                            : 'text-neutral-400 dark:text-neutral-500 group-hover:text-primary'
                        }`}
                      >
                        {project.index}
                      </span>

                      <div className="min-w-0 space-y-1">
                        <h3
                          className={`font-display font-bold text-lg sm:text-xl lg:text-2xl tracking-tight transition-colors truncate ${
                            isActive
                              ? 'text-neutral-950 dark:text-white'
                              : 'text-neutral-700 dark:text-neutral-300 group-hover:text-neutral-950 dark:group-hover:text-white'
                          }`}
                        >
                          {project.title}
                        </h3>
                        <p className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400 flex items-center gap-2 truncate">
                          <span>{project.category}</span>
                          <span aria-hidden="true">&bull;</span>
                          <span>{project.timeline}</span>
                        </p>
                      </div>
                    </div>

                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                        isActive
                          ? 'bg-primary/12 text-primary translate-x-0'
                          : 'text-neutral-400 dark:text-neutral-500 group-hover:text-primary group-hover:translate-x-0.5'
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </button>

                  {/* Mobile / Tablet Inline Expanded Preview */}
                  {isActive && (
                    <div className="lg:hidden mt-3 mb-3 rounded-2xl bg-surface border border-hairline overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setSelectedModalProject(project)}
                        aria-label={`Quick view ${project.title}`}
                        className="relative block aspect-[16/10] w-full bg-neutral-900 cursor-pointer overflow-hidden"
                      >
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          unoptimized={project.image?.startsWith('data:')}
                          sizes="100vw"
                          className="object-cover"
                        />
                      </button>
                      <div className="p-4 space-y-3">
                        <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-3">
                          {project.shortDesc}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.slice(0, 3).map((t) => (
                            <span
                              key={t}
                              className="px-2.5 py-0.5 rounded-full bg-canvas border border-hairline text-[10px] font-mono text-neutral-700 dark:text-neutral-300"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <div className="pt-3 border-t border-hairline flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedModalProject(project)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-canvas border border-hairline hover:border-primary/40 text-neutral-800 dark:text-neutral-200 text-xs font-semibold transition-all cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Quick View</span>
                          </button>

                          <Link
                            href={`/projects/${project.id}`}
                            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary hover:bg-tertiary text-xs font-bold transition-all cursor-pointer"
                          >
                            <span>Case Study</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Desktop Sticky Clean Preview Card */}
          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-28">
            {activeProject && (
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeProject.id}
                  onMouseMove={updateSpotlightPos}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="spotlight-border rounded-3xl bg-surface border border-hairline overflow-hidden shadow-sm"
                >
                  {/* Unobstructed Clean Visual Frame */}
                  <button
                    type="button"
                    onClick={() => setSelectedModalProject(activeProject)}
                    aria-label={`Quick view ${activeProject.title}`}
                    className="group relative block w-full aspect-[16/10] overflow-hidden bg-neutral-900 cursor-pointer"
                  >
                    <Image
                      src={activeProject.image}
                      alt={activeProject.title}
                      fill
                      unoptimized={activeProject.image?.startsWith('data:')}
                      sizes="(max-width: 1280px) 50vw, 640px"
                      priority
                      quality={90}
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </button>

                  {/* Clean Editorial Details */}
                  <div className="p-6 sm:p-7 space-y-5">
                    <div className="flex items-center justify-between gap-3 text-xs font-mono">
                      <span className="text-primary font-semibold">
                        {activeProject.index} &bull; {activeProject.category}
                      </span>
                      <span className="text-neutral-500 dark:text-neutral-400">
                        {activeProject.outcome || activeProject.timeline}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display font-bold text-2xl text-neutral-950 dark:text-white tracking-tight">
                        {activeProject.title}
                      </h3>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-3 font-sans">
                        {activeProject.shortDesc}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.tech.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-full bg-canvas border border-hairline text-[11px] font-mono text-neutral-700 dark:text-neutral-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-hairline flex items-center justify-between gap-3">
                      <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400 truncate">
                        {activeProject.role}
                      </span>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setSelectedModalProject(activeProject)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-canvas hover:border-primary/50 border border-hairline text-neutral-800 dark:text-neutral-200 font-sans text-xs font-semibold transition-all active:scale-95 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Quick View</span>
                        </button>

                        <Magnetic strength={0.2}>
                          <Link
                            href={`/projects/${activeProject.id}`}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary hover:bg-tertiary font-sans text-xs font-bold transition-all shadow-xs active:scale-95 cursor-pointer"
                          >
                            <span>Case Study</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </Magnetic>
                      </div>
                    </div>
                  </div>
                </motion.article>
              </AnimatePresence>
            )}
          </div>
        </div>
      )}

      <ProjectDetailModal
        project={selectedModalProject}
        isOpen={Boolean(selectedModalProject)}
        onClose={() => setSelectedModalProject(null)}
        onNext={() => {
          if (hasNextModal) setSelectedModalProject(filteredProjects[selectedModalIndex + 1]);
        }}
        onPrev={() => {
          if (hasPrevModal) setSelectedModalProject(filteredProjects[selectedModalIndex - 1]);
        }}
        hasNext={hasNextModal}
        hasPrev={hasPrevModal}
      />
    </section>
  );
}

export default ProjectsSection;
