'use client';

import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import Image from 'next/image';
import { useTheme } from 'next-themes';
import {
  Search,
  Home,
  User,
  FolderGit2,
  MessageSquare,
  Mail,
  Sun,
  Moon,
  Copy,
  Check,
  Music,
  Sliders,
  ShieldCheck,
  ArrowUpRight,
  CornerDownLeft,
  Sparkles,
  FileText,
} from 'lucide-react';
import { ProjectItem } from '@/types/portfolio';
import { CV_LINKTREE_URL, projectsData } from '@/data/portfolio-data';
import { fetchAllProjects } from '@/lib/projects';
import { useLiquidTransition } from '@/components/ui/LiquidTransition';

interface CommandItem {
  id: string;
  label: string;
  subtitle?: string;
  group: 'Navigation' | 'Projects' | 'Actions';
  keywords?: string;
  icon: React.ReactNode;
  previewImage?: string;
  previewMeta?: string;
  onSelect: () => void;
}

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [projects, setProjects] = useState<ProjectItem[]>(projectsData);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const { triggerTransition } = useLiquidTransition();

  useEffect(() => {
    let cancelled = false;
    fetchAllProjects().then((data) => {
      if (!cancelled && data.length > 0) setProjects(data);
    });

    const handleMusicStatus = (e: any) => {
      if (typeof e.detail?.isPlaying === 'boolean') {
        setIsMusicPlaying(e.detail.isPlaying);
      }
    };

    const handleOpenEvent = () => setIsOpen(true);

    window.addEventListener('music-status', handleMusicStatus);
    window.addEventListener('open-command-palette', handleOpenEvent);
    return () => {
      cancelled = true;
      window.removeEventListener('music-status', handleMusicStatus);
      window.removeEventListener('open-command-palette', handleOpenEvent);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const closeAndRun = useCallback((fn: () => void) => {
    setIsOpen(false);
    fn();
  }, []);

  const items: CommandItem[] = useMemo(() => {
    const email = 'jherycotakizawa@gmail.com';
    const navItems: CommandItem[] = [
      {
        id: 'nav-home',
        label: 'Home',
        subtitle: 'Kembali ke bagian atas',
        group: 'Navigation',
        keywords: 'hero top landing',
        icon: <Home className="w-4 h-4" />,
        onSelect: () => closeAndRun(() => triggerTransition('/#home', 'HOME')),
      },
      {
        id: 'nav-about',
        label: 'About & Tech Stack',
        subtitle: 'Profil, keahlian, dan teknologi',
        group: 'Navigation',
        keywords: 'skills stack bio',
        icon: <User className="w-4 h-4" />,
        onSelect: () => closeAndRun(() => triggerTransition('/#about', 'ABOUT')),
      },
      {
        id: 'nav-design-lab',
        label: 'Design & Code Token Lab',
        subtitle: 'Uji border radius, elevation, dan CSS token live',
        group: 'Navigation',
        keywords: 'playground lab ui ux design tokens css',
        icon: <Sliders className="w-4 h-4 text-primary" />,
        onSelect: () =>
          closeAndRun(() => {
            triggerTransition('/#about', 'DESIGN LAB');
            setTimeout(() => {
              window.dispatchEvent(new CustomEvent('open-design-lab'));
            }, 350);
          }),
      },
      {
        id: 'nav-projects',
        label: 'Selected Projects',
        subtitle: 'Lihat showcase karya pilihan',
        group: 'Navigation',
        keywords: 'works portfolio case study',
        icon: <FolderGit2 className="w-4 h-4" />,
        onSelect: () => closeAndRun(() => triggerTransition('/#projects', 'PROJECTS')),
      },
      {
        id: 'nav-credentials',
        label: 'Credentials, Profile & GitHub Activity',
        subtitle: 'Halaman /about lengkap + live repos',
        group: 'Navigation',
        keywords: 'profile github education pplg credentials',
        icon: <Sparkles className="w-4 h-4" />,
        onSelect: () => closeAndRun(() => triggerTransition('/about', 'CREDENTIALS')),
      },
      {
        id: 'nav-guestbook',
        label: 'Guestbook',
        subtitle: 'Tinggalkan tanda tangan & pesan publik',
        group: 'Navigation',
        keywords: 'comments threads signatures',
        icon: <MessageSquare className="w-4 h-4" />,
        onSelect: () => closeAndRun(() => triggerTransition('/#guestbook', 'GUESTBOOK')),
      },
      {
        id: 'nav-contact',
        label: 'Contact & 3D Badge',
        subtitle: 'Kirim pesan atau interaksi Lanyard 3D',
        group: 'Navigation',
        keywords: 'email hire inquiry lanyard',
        icon: <Mail className="w-4 h-4" />,
        onSelect: () => closeAndRun(() => triggerTransition('/#contact', 'CONTACT')),
      },
      {
        id: 'nav-admin',
        label: 'Admin Studio',
        subtitle: 'Buka dashboard pengelolaan konten (/admin)',
        group: 'Navigation',
        keywords: 'dashboard login cms',
        icon: <ShieldCheck className="w-4 h-4" />,
        onSelect: () => closeAndRun(() => triggerTransition('/admin', 'ADMIN')),
      },
    ];

    const projectItems: CommandItem[] = projects.map((proj) => ({
      id: `proj-${proj.id}`,
      label: proj.title,
      subtitle: `${proj.category} • ${proj.timeline}`,
      group: 'Projects',
      keywords: `${proj.tech.join(' ')} ${proj.arch}`,
      icon: <ArrowUpRight className="w-4 h-4 text-primary" />,
      previewImage: proj.image,
      previewMeta: proj.shortDesc,
      onSelect: () => closeAndRun(() => triggerTransition(`/projects/${proj.id}`, proj.index)),
    }));

    const actionItems: CommandItem[] = [
      {
        id: 'act-theme',
        label: resolvedTheme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        subtitle: 'Ubah tampilan terang / gelap',
        group: 'Actions',
        keywords: 'theme dark light appearance',
        icon:
          resolvedTheme === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-indigo-500" />
          ),
        onSelect: () =>
          closeAndRun(() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')),
      },
      {
        id: 'act-copy-email',
        label: copiedEmail ? 'Email Copied!' : 'Copy Email Address',
        subtitle: email,
        group: 'Actions',
        keywords: 'mail contact clipboard',
        icon: copiedEmail ? (
          <Check className="w-4 h-4 text-emerald-500" />
        ) : (
          <Copy className="w-4 h-4" />
        ),
        onSelect: () => {
          navigator.clipboard?.writeText(email).catch(() => {});
          setCopiedEmail(true);
          setTimeout(() => {
            setCopiedEmail(false);
            setIsOpen(false);
          }, 700);
        },
      },
      {
        id: 'act-cv',
        label: 'Open CV on Linktree',
        subtitle: 'linktr.ee/jherycotakizawaa',
        group: 'Actions',
        keywords: 'cv resume linktree download',
        icon: <FileText className="w-4 h-4 text-primary" />,
        onSelect: () =>
          closeAndRun(() =>
            window.open(CV_LINKTREE_URL, '_blank', 'noopener,noreferrer')
          ),
      },
      {
        id: 'act-music',
        label: isMusicPlaying ? 'Pause Background Music' : 'Play Background Music',
        subtitle: 'Kontrol audio pemutar musik',
        group: 'Actions',
        keywords: 'audio song bgm sound',
        icon: <Music className="w-4 h-4 text-primary" />,
        onSelect: () =>
          closeAndRun(() => window.dispatchEvent(new CustomEvent('toggle-music'))),
      },
    ];

    return [...navItems, ...projectItems, ...actionItems];
  }, [projects, resolvedTheme, setTheme, triggerTransition, closeAndRun, copiedEmail, isMusicPlaying]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.subtitle?.toLowerCase().includes(q) ||
        item.keywords?.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleListKeyDown = (e: React.KeyboardEvent) => {
    if (filteredItems.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      filteredItems[selectedIndex]?.onSelect();
    }
  };

  if (!isOpen) return null;

  const activeItem = filteredItems[selectedIndex];
  const groups: Array<'Navigation' | 'Projects' | 'Actions'> = ['Navigation', 'Projects', 'Actions'];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      className="no-print fixed inset-0 z-[99990] flex items-start justify-center pt-[12vh] px-4 bg-black/60 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) setIsOpen(false);
      }}
    >
      <div
        onKeyDown={handleListKeyDown}
        className="w-full max-w-2xl rounded-3xl bg-white/95 dark:bg-[#111117]/95 backdrop-blur-2xl border border-neutral-200 dark:border-white/15 shadow-[0_28px_80px_rgba(0,0,0,0.45)] overflow-hidden text-neutral-900 dark:text-white"
      >
        {/* Search Bar */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-neutral-200 dark:border-white/10">
          <Search className="w-4 h-4 text-primary shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ketik perintah, proyek, atau halaman... (cth: Design Lab, Dark, CV)"
            className="flex-1 bg-transparent border-none outline-none text-sm font-sans placeholder:text-neutral-400 dark:placeholder:text-neutral-500"
          />
          <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md bg-neutral-100 dark:bg-white/10 border border-neutral-200 dark:border-white/10 font-mono text-[10px] text-neutral-500 dark:text-neutral-400">
            ESC
          </kbd>
        </div>

        {/* Body: List + Optional Live Project Preview */}
        <div className="grid grid-cols-1 md:grid-cols-12 max-h-[58vh]">
          <div
            className={`${
              activeItem?.previewImage ? 'md:col-span-7' : 'md:col-span-12'
            } overflow-y-auto p-2.5 space-y-3`}
          >
            {filteredItems.length === 0 ? (
              <div className="py-10 text-center text-xs font-mono text-neutral-500">
                Tidak ada perintah yang cocok untuk &quot;{query}&quot;
              </div>
            ) : (
              groups.map((group) => {
                const groupItems = filteredItems.filter((item) => item.group === group);
                if (groupItems.length === 0) return null;

                return (
                  <div key={group} className="space-y-1">
                    <div className="px-3 py-1 text-[10px] font-mono uppercase tracking-wider font-semibold text-neutral-400 dark:text-neutral-500">
                      {group}
                    </div>
                    {groupItems.map((item) => {
                      const idx = filteredItems.indexOf(item);
                      const isActive = idx === selectedIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setSelectedIndex(idx)}
                          onClick={item.onSelect}
                          className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-primary/12 text-neutral-950 dark:text-white border border-primary/30'
                              : 'border border-transparent hover:bg-neutral-100 dark:hover:bg-white/5 text-neutral-700 dark:text-neutral-300'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                                isActive
                                  ? 'bg-primary/20 text-primary'
                                  : 'bg-neutral-100 dark:bg-white/5 text-neutral-500 dark:text-neutral-400'
                              }`}
                            >
                              {item.icon}
                            </span>
                            <div className="min-w-0">
                              <div className="text-xs sm:text-sm font-semibold truncate">
                                {item.label}
                              </div>
                              {item.subtitle && (
                                <div className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate">
                                  {item.subtitle}
                                </div>
                              )}
                            </div>
                          </div>

                          {isActive && (
                            <CornerDownLeft className="w-3.5 h-3.5 text-primary shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                );
              })
            )}
          </div>

          {/* Floating Project Thumbnail Preview Panel */}
          {activeItem?.previewImage && (
            <div className="hidden md:flex md:col-span-5 flex-col justify-between p-4 border-l border-neutral-200 dark:border-white/10 bg-neutral-50/70 dark:bg-white/[0.02]">
              <div className="space-y-3">
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-neutral-200 dark:border-white/10 bg-neutral-900">
                  <Image
                    src={activeItem.previewImage}
                    alt={activeItem.label}
                    fill
                    unoptimized={activeItem.previewImage.startsWith('data:')}
                    sizes="280px"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-primary font-bold">
                    Case Study Preview
                  </span>
                  <h4 className="font-display font-bold text-sm">{activeItem.label}</h4>
                  {activeItem.previewMeta && (
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-3 leading-relaxed">
                      {activeItem.previewMeta}
                    </p>
                  )}
                </div>
              </div>
              <div className="pt-3 border-t border-neutral-200 dark:border-white/10 text-[11px] font-mono text-neutral-400 flex items-center justify-between">
                <span>Tekan Enter untuk buka</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-primary" />
              </div>
            </div>
          )}
        </div>

        {/* Footer Shortcut Hints */}
        <div className="px-5 py-2.5 border-t border-neutral-200 dark:border-white/10 bg-neutral-50/80 dark:bg-white/[0.02] flex items-center justify-between text-[11px] font-mono text-neutral-500 dark:text-neutral-400">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigasi</span>
            <span>↵ Pilih</span>
          </div>
          <span>Takizawa Command Palette</span>
        </div>
      </div>
    </div>
  );
}

export default CommandPalette;
