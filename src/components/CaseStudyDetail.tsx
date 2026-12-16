import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  X,
  ExternalLink,
  Mail,
  Maximize2
} from 'lucide-react';
import { Project, PORTFOLIO_DATA } from '../data/portfolioData';
import {
  IPhoneMockup,
  LowFidelityWireframes,
  PersonaCard,
  ResearchVisuals,
  StyleGuideBoard,
  UserFlowDiagram
} from './CaseStudyVisuals';

interface CaseStudyDetailProps {
  project: Project;
  theme?: 'dark' | 'light';
  onClose: () => void;
  onGoHome?: () => void;
  onSelectProject: (projectId: string) => void;
  onOpenContact: () => void;
}

export const CaseStudyDetail: React.FC<CaseStudyDetailProps> = ({
  project,
  theme = 'light',
  onClose,
  onGoHome,
  onSelectProject,
  onOpenContact
}) => {
  const isLight = theme === 'light';
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeScreenIndex, setActiveScreenIndex] = useState<number | null>(null);
  const [activeDiagram, setActiveDiagram] = useState<{
    title: string;
    image: string;
    description?: string;
  } | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSectionId, setActiveSectionId] = useState('cs-overview');

  const solutionScreens = project.solution.screens || [];
  const hasPrototypeSection = Boolean(
    project.prototypeTesting && project.prototypeTesting.paragraphs.length > 0
  );

  // Key jumpable sections for the sticky mini table-of-contents
  const tocItems = useMemo(() => {
    const items = [
      { id: 'cs-overview', label: 'Overview' },
      { id: 'cs-research', label: 'Research' },
      { id: 'cs-define', label: 'Define' },
      { id: 'cs-hifidelity', label: 'Hi-Fidelity' }
    ];
    if (hasPrototypeSection) {
      items.push({ id: 'cs-prototype', label: 'Prototype' });
    }
    items.push({ id: 'cs-takeaways', label: 'Takeaways' });
    return items;
  }, [hasPrototypeSection]);

  // Dynamic sequential section numbering so numbers never skip when optional sections are omitted
  const sectionNumbers = useMemo(() => {
    let n = 1;
    const fmt = () => String(n++).padStart(2, '0');
    return {
      overview: fmt(),
      research: fmt(),
      define: fmt(),
      personas: fmt(),
      userFlow: fmt(),
      ia: project.informationArchitecture ? fmt() : '',
      wireframes: fmt(),
      designSystem: fmt(),
      hiFidelity: fmt(),
      prototype: hasPrototypeSection ? fmt() : '',
      takeaways: fmt()
    };
  }, [project.informationArchitecture, hasPrototypeSection]);

  // Lock body scroll when open
  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  // Scroll case study view to top & reset lightboxes/progress when switching projects
  useEffect(() => {
    setActiveScreenIndex(null);
    setActiveDiagram(null);
    setScrollProgress(0);
    setActiveSectionId('cs-overview');
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [project.id]);

  // Track reading progress & active section on container scroll
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = container;
      const maxScroll = Math.max(scrollHeight - clientHeight, 1);
      const pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
      setScrollProgress(pct);

      const containerRect = container.getBoundingClientRect();
      const offsetThreshold = 180;
      let currentActive = tocItems[0]?.id || 'cs-overview';

      for (const item of tocItems) {
        const el = container.querySelector(`#${item.id}`) as HTMLElement | null;
        if (el) {
          const topRelative = el.getBoundingClientRect().top - containerRect.top;
          if (topRelative <= offsetThreshold) {
            currentActive = item.id;
          }
        }
      }

      // Snap to last section when scrolled near bottom
      if (scrollTop + clientHeight >= scrollHeight - 60 && tocItems.length > 0) {
        currentActive = tocItems[tocItems.length - 1].id;
      }

      setActiveSectionId(currentActive);
    };

    handleScroll();
    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, [tocItems, project.id]);

  // Keyboard escape & lightbox navigation listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeDiagram) {
          setActiveDiagram(null);
        } else if (activeScreenIndex !== null) {
          setActiveScreenIndex(null);
        } else {
          onClose();
        }
      } else if (activeScreenIndex !== null && solutionScreens.length > 1) {
        if (e.key === 'ArrowRight') {
          setActiveScreenIndex((prev) =>
            prev === null ? null : (prev + 1) % solutionScreens.length
          );
        } else if (e.key === 'ArrowLeft') {
          setActiveScreenIndex((prev) =>
            prev === null
              ? null
              : (prev - 1 + solutionScreens.length) % solutionScreens.length
          );
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, activeScreenIndex, activeDiagram, solutionScreens.length]);

  const scrollToSection = (sectionId: string) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const target = container.querySelector(`#${sectionId}`) as HTMLElement | null;
    if (!target) return;

    const containerRect = container.getBoundingClientRect();
    const targetTop =
      target.getBoundingClientRect().top - containerRect.top + container.scrollTop - 124;
    container.scrollTo({
      top: Math.max(0, targetTop),
      behavior: 'smooth'
    });
  };

  const currentIndex = PORTFOLIO_DATA.projects.findIndex((p) => p.id === project.id);
  const nextProject =
    PORTFOLIO_DATA.projects[(currentIndex + 1) % PORTFOLIO_DATA.projects.length];
  const prevProject =
    PORTFOLIO_DATA.projects[
      (currentIndex - 1 + PORTFOLIO_DATA.projects.length) % PORTFOLIO_DATA.projects.length
    ];

  const isPhc = project.id === 'phc-connect';

  // High-contrast primary & secondary accents per project (brightened cleanly in dark mode)
  const primaryAccent = isPhc
    ? '#3370DB'
    : !isLight && project.accentColor.toLowerCase() === '#14532d'
      ? '#22985B'
      : !isLight && project.accentColor.toLowerCase() === '#18181b'
        ? '#f4f4f5'
        : project.accentColor;

  const eyebrowPrimaryColor = primaryAccent;
  const eyebrowSecondaryColor = isPhc
    ? '#22985B'
    : project.id === 'agricsense'
      ? '#d97706'
      : project.id === 'citrone'
        ? '#3b82f6'
        : project.id === 'sharelet'
          ? '#0CC6F9'
          : eyebrowPrimaryColor;

  const activePillTextClass =
    !isLight && primaryAccent.toLowerCase() === '#f4f4f5'
      ? 'text-zinc-950 shadow-xs'
      : 'text-white shadow-xs';

  const headingClass = isLight ? 'text-zinc-950' : 'text-white';
  const bodyCopyClass = isLight
    ? 'text-sm sm:text-[15px] leading-[1.68] text-zinc-700'
    : 'text-sm sm:text-[15px] leading-[1.68] text-[#B4B4BC]';

  const renderEyebrow = (num: string, label: string, useSecondary = false) => (
    <span
      className="block text-[11px] font-mono font-semibold uppercase tracking-[0.2em] mb-2.5"
      style={{ color: useSecondary ? eyebrowSecondaryColor : eyebrowPrimaryColor }}
    >
      {num} / {label}
    </span>
  );

  const dialogTitleId = `case-study-title-${project.id}`;

  return (
    <div
      ref={scrollContainerRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={dialogTitleId}
      className={`fixed inset-0 z-50 overflow-y-auto transition-colors ${
        isLight ? 'bg-[#f4f5f6] text-zinc-800' : 'bg-[#09090b] text-[#B4B4BC]'
      }`}
    >
      {/* Fixed Reading-Progress Bar along top viewport edge */}
      <div
        className={`fixed top-0 left-0 right-0 z-[60] h-[3px] pointer-events-none ${
          isLight ? 'bg-zinc-200/70' : 'bg-zinc-900/90'
        }`}
        aria-hidden="true"
      >
        <div
          className="h-full transition-[width] duration-150 ease-out"
          style={{
            width: `${scrollProgress}%`,
            backgroundColor: isPhc ? '#3370DB' : primaryAccent
          }}
        />
      </div>

      {/* Sticky Top Header & Section Jumper */}
      <div
        className={`sticky top-0 z-40 backdrop-blur-md border-b ${
          isLight
            ? 'bg-[#f4f5f6]/92 border-zinc-200/90'
            : 'bg-[#09090b]/92 border-zinc-800/80'
        }`}
      >
        <div className="w-full px-5 sm:px-8 md:px-12 lg:px-[90px] py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={onGoHome || onClose}
              className={`text-sm sm:text-base font-bold tracking-tight font-display whitespace-nowrap transition-colors cursor-pointer ${
                isLight
                  ? 'text-zinc-950 hover:text-amber-600'
                  : 'text-white hover:text-amber-400'
              }`}
            >
              {PORTFOLIO_DATA.personal.fullName}
            </button>
            <span
              aria-hidden="true"
              className={`h-4 w-px ${isLight ? 'bg-zinc-300' : 'bg-zinc-700'}`}
            />
            <button
              type="button"
              onClick={onClose}
              className={`inline-flex items-center gap-1.5 text-xs md:text-sm font-medium transition-colors group cursor-pointer whitespace-nowrap ${
                isLight ? 'text-zinc-600 hover:text-zinc-950' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span className="hidden sm:inline">Back to Works</span>
              <span className="sm:hidden">Works</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs truncate">
            <span className={`hidden sm:inline ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
              {project.category}
            </span>
            <span className={`hidden sm:inline ${isLight ? 'text-zinc-300' : 'text-zinc-600'}`}>
              ·
            </span>
            <span className={`font-semibold truncate ${isLight ? 'text-zinc-900' : 'text-white'}`}>
              {project.title}
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenContact}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-colors hidden sm:inline-flex items-center gap-2 cursor-pointer whitespace-nowrap border ${
                isLight
                  ? 'bg-[#fef9ee] hover:bg-[#f8ebd0] text-[#1d1407] border-[#e6d2ab] hover:border-[#cfa968]'
                  : 'bg-[#1c150a] hover:bg-[#2b200f] text-[#fdf4e2] border-[#453318] hover:border-[#6b4f24]'
              }`}
            >
              <Mail className="w-4 h-4" />
              <span>Discuss Project</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className={`min-h-[44px] min-w-[44px] p-2.5 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                isLight
                  ? 'bg-[#fef9ee] hover:bg-[#f8ebd0] border-[#e6d2ab] hover:border-[#cfa968] text-[#1d1407]'
                  : 'bg-[#1c150a] hover:bg-[#2b200f] border-[#453318] hover:border-[#6b4f24] text-[#fdf4e2]'
              }`}
              aria-label="Close Case Study"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Sticky Mini Table-of-Contents / Section Jumper */}
        <nav
          aria-label="Case study sections"
          className={`px-5 sm:px-8 md:px-12 lg:px-[90px] py-2 border-t overflow-x-auto no-scrollbar ${
            isLight
              ? 'border-zinc-200/70 bg-white/60'
              : 'border-zinc-800/60 bg-[#0d0d11]/85'
          }`}
        >
          <div className="w-full flex items-center sm:justify-center gap-1.5 min-w-max">
            {tocItems.map((item) => {
              const isActive = activeSectionId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? activePillTextClass
                      : isLight
                        ? 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-200/60'
                        : 'text-zinc-400 hover:text-white hover:bg-zinc-800/70'
                  }`}
                  style={
                    isActive
                      ? { backgroundColor: primaryAccent }
                      : undefined
                  }
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      </div>

      {/* Editorial Case Study Monograph */}
      <article className="w-full px-5 sm:px-8 md:px-12 lg:px-[90px] py-12 md:py-20 space-y-24 md:space-y-32">
        {/* 1. SPLIT HERO HEADER */}
        <header
          className={
            project.hideHeroImage
              ? 'max-w-2xl space-y-8'
              : 'grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center'
          }
        >
          <div className={project.hideHeroImage ? 'space-y-8' : 'lg:col-span-5 space-y-7'}>
            <div className="space-y-3">
              <span
                className="inline-block text-[11px] font-mono font-semibold uppercase tracking-[0.2em]"
                style={{ color: eyebrowPrimaryColor }}
              >
                {project.category} · {project.year}
              </span>
              <h2
                id={dialogTitleId}
                className={`text-4xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase font-display text-balance ${headingClass}`}
              >
                {project.title}
              </h2>
              <p className={`text-sm sm:text-base leading-relaxed ${isLight ? 'text-zinc-600' : 'text-[#B4B4BC]'}`}>
                {project.tagline}
              </p>
            </div>

            {/* Role / Deliverables / Duration Metadata Row */}
            <div
              className={`grid grid-cols-3 gap-4 sm:gap-6 pt-5 border-t ${
                isLight ? 'border-zinc-200/80' : 'border-zinc-800/80'
              }`}
            >
              <div>
                <span
                  className={`block text-xs font-semibold mb-1.5 ${
                    isLight ? 'text-zinc-900' : 'text-white'
                  }`}
                >
                  Role
                </span>
                <span
                  className={`block text-xs sm:text-sm leading-snug ${
                    isLight ? 'text-zinc-600' : 'text-[#B4B4BC]'
                  }`}
                >
                  {project.role}
                </span>
              </div>

              <div>
                <span
                  className={`block text-xs font-semibold mb-1.5 ${
                    isLight ? 'text-zinc-900' : 'text-white'
                  }`}
                >
                  Deliverables
                </span>
                <span
                  className={`block text-xs sm:text-sm leading-snug ${
                    isLight ? 'text-zinc-600' : 'text-[#B4B4BC]'
                  }`}
                >
                  {project.deliverables}
                </span>
              </div>

              <div>
                <span
                  className={`block text-xs font-semibold mb-1.5 ${
                    isLight ? 'text-zinc-900' : 'text-white'
                  }`}
                >
                  Duration
                </span>
                <span
                  className={`block text-xs sm:text-sm leading-snug ${
                    isLight ? 'text-zinc-600' : 'text-[#B4B4BC]'
                  }`}
                >
                  {project.timeline}
                </span>
              </div>
            </div>
          </div>

          {/* Right Hero Mockup */}
          {!project.hideHeroImage && (
            <div className="lg:col-span-7 flex items-center justify-center">
              {project.heroMockupImage ? (
                <div
                  style={
                    !isLight && project.previewDarkBg
                      ? {
                          background: project.previewDarkBg,
                          borderColor: project.previewDarkBorder
                        }
                      : undefined
                  }
                  className={`relative w-full rounded-3xl border overflow-hidden px-6 py-10 sm:px-12 sm:py-12 flex items-center justify-center ${
                    isLight
                      ? 'bg-gradient-to-b from-[#eef3fb] via-[#f5f8fd] to-white border-zinc-200/90 shadow-xs'
                      : 'bg-gradient-to-b from-[#131926] via-[#0e1118] to-[#09090b] border-zinc-800/80 shadow-2xl'
                  }`}
                >
                  {/* Subtle ambient glow behind device */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-60"
                    style={{
                      background: isLight
                        ? 'radial-gradient(circle at 50% 45%, rgba(51,112,219,0.12), transparent 65%)'
                        : 'radial-gradient(circle at 50% 45%, rgba(51,112,219,0.22), rgba(34,152,91,0.06) 45%, transparent 72%)'
                    }}
                  />
                  <div className="relative z-10">
                    <IPhoneMockup
                      src={project.heroMockupImage}
                      alt={`${project.title} — ${project.tagline}`}
                    />
                  </div>
                </div>
              ) : (
                <div
                  style={
                    !isLight && project.previewDarkBg
                      ? {
                          background: project.previewDarkBg,
                          borderColor: project.previewDarkBorder
                        }
                      : undefined
                  }
                  className={`relative w-full rounded-3xl border overflow-hidden px-6 py-8 sm:px-10 sm:py-10 flex items-center justify-center ${
                    isLight
                      ? 'bg-gradient-to-b from-zinc-100 via-zinc-50 to-white border-zinc-200/90 shadow-xs'
                      : 'bg-gradient-to-b from-[#151720] via-[#0f1016] to-[#09090b] border-zinc-800/80 shadow-2xl'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-45"
                    style={{
                      background: `radial-gradient(circle at 50% 45%, ${primaryAccent}24, transparent 70%)`
                    }}
                  />
                  <img
                    src={project.previewImage}
                    alt={`${project.title} — ${project.tagline}`}
                    className="relative z-10 w-full h-auto max-h-[420px] object-contain mx-auto rounded-2xl drop-shadow-xl"
                  />
                </div>
              )}
            </div>
          )}
        </header>

        {/* 2. OVERVIEW */}
        {project.overviewStructured ? (
          <section id="cs-overview" className="scroll-mt-32 space-y-8">
            <div>
              {renderEyebrow(sectionNumbers.overview, 'OVERVIEW')}
              <h2
                className={`text-2xl sm:text-3xl md:text-4xl font-bold font-display tracking-tight ${headingClass}`}
              >
                Overview
              </h2>
            </div>

            {/* Side-by-side Challenge & Solution Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              <div
                className={`rounded-2xl border p-6 sm:p-7 space-y-3 ${
                  isLight
                    ? 'bg-white border-zinc-200/90 shadow-2xs'
                    : 'bg-[#111216] border-zinc-800/90'
                }`}
              >
                <span
                  className="inline-block text-[11px] font-mono font-semibold uppercase tracking-[0.18em]"
                  style={{ color: eyebrowPrimaryColor }}
                >
                  The Challenge
                </span>
                <p className={bodyCopyClass}>{project.overviewStructured.challenge}</p>
              </div>

              <div
                className={`rounded-2xl border p-6 sm:p-7 space-y-3 ${
                  isLight
                    ? 'bg-white border-zinc-200/90 shadow-2xs'
                    : 'bg-[#111216] border-zinc-800/90'
                }`}
              >
                <span
                  className="inline-block text-[11px] font-mono font-semibold uppercase tracking-[0.18em]"
                  style={{ color: eyebrowSecondaryColor }}
                >
                  The Solution
                </span>
                <p className={bodyCopyClass}>{project.overviewStructured.solution}</p>
              </div>
            </div>

            {/* Prominent User Goal Blockquote */}
            <blockquote
              className={`rounded-r-2xl border-l-4 px-6 sm:px-8 py-6 sm:py-7 space-y-2.5 ${
                isLight
                  ? 'bg-white border-y border-r border-zinc-200/80 shadow-2xs'
                  : 'bg-[#11131b]/90 border-y border-r border-zinc-800/70'
              }`}
              style={{ borderLeftColor: eyebrowPrimaryColor }}
            >
              <span
                className="block text-[11px] font-mono font-semibold uppercase tracking-[0.18em]"
                style={{ color: eyebrowPrimaryColor }}
              >
                User Goal
              </span>
              <p
                className={`text-lg sm:text-xl md:text-2xl font-display font-semibold leading-snug tracking-tight ${headingClass}`}
              >
                “{project.overviewStructured.userGoal}”
              </p>
            </blockquote>

            {/* Concise Impact Callout */}
            <div
              className={`rounded-2xl border px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 ${
                isLight
                  ? 'bg-white border-zinc-200/90 shadow-2xs'
                  : 'bg-[#101317]/90 border-zinc-800/90'
              }`}
              style={{
                borderColor: isLight ? undefined : `${eyebrowSecondaryColor}40`
              }}
            >
              <span
                className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-[0.18em] shrink-0"
                style={{ color: eyebrowSecondaryColor }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: eyebrowSecondaryColor }}
                  aria-hidden="true"
                />
                <span>{project.overviewStructured.impactLabel || 'Clinic Impact'}</span>
              </span>
              <p
                className={`text-sm sm:text-[15px] leading-relaxed ${
                  isLight ? 'text-zinc-800' : 'text-zinc-200'
                }`}
              >
                {project.overviewStructured.clinicImpact}
              </p>
            </div>
          </section>
        ) : (
          <section
            id="cs-overview"
            className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
          >
            {/* Left Editorial Preview Frame */}
            <div className="lg:col-span-6">
              <div
                className={`rounded-2xl overflow-hidden p-5 sm:p-8 flex items-center justify-center ${
                  isLight
                    ? 'bg-white border border-zinc-200/80 shadow-xs'
                    : 'bg-zinc-900/70 border border-zinc-800'
                }`}
              >
                <div className="w-full overflow-hidden rounded-xl transform -rotate-2 transition-transform duration-300 hover:rotate-0">
                  <img
                    src={project.previewImage}
                    alt={`${project.title} overview showcase`}
                    className={`w-full aspect-[4/3] ${
                      project.previewFit === 'contain' ? 'object-contain p-2' : 'object-cover'
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* Right Overview Copy */}
            <div className="lg:col-span-6 space-y-4">
              <div>
                {renderEyebrow(sectionNumbers.overview, 'OVERVIEW')}
                <h2
                  className={`text-2xl sm:text-3xl font-bold font-display tracking-tight ${headingClass}`}
                >
                  Overview
                </h2>
              </div>
              <div className="space-y-4">
                {project.overviewParagraphs.map((paragraph, idx) => (
                  <p key={idx} className={bodyCopyClass}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 3. RESEARCH */}
        <section id="cs-research" className="scroll-mt-32">
          {renderEyebrow(sectionNumbers.research, 'RESEARCH', true)}
          <h2
            className={`text-2xl sm:text-3xl md:text-4xl font-bold font-display tracking-tight mb-5 ${headingClass}`}
          >
            Research
          </h2>
          <div className="space-y-4 max-w-4xl">
            {project.research.paragraphs.map((paragraph, idx) => (
              <p key={idx} className={bodyCopyClass}>
                {paragraph}
              </p>
            ))}
          </div>

          <ResearchVisuals project={project} isLight={isLight} />
        </section>

        {/* 4. DEFINE & PROBLEM STATEMENT */}
        <section id="cs-define" className="scroll-mt-32 space-y-10">
          {project.define.paragraphs.length > 0 && (
            <div className="space-y-4 max-w-4xl">
              <div>
                {renderEyebrow(sectionNumbers.define, 'DEFINE')}
                <h2
                  className={`text-2xl sm:text-3xl md:text-4xl font-bold font-display tracking-tight ${headingClass}`}
                >
                  Define
                </h2>
              </div>
              {project.define.paragraphs.map((paragraph, idx) => (
                <p key={idx} className={bodyCopyClass}>
                  {paragraph}
                </p>
              ))}
            </div>
          )}

          <div className="space-y-4 max-w-4xl">
            {project.define.paragraphs.length === 0 &&
              renderEyebrow(sectionNumbers.define, 'DEFINE')}
            <h3
              className={`${
                project.define.paragraphs.length > 0
                  ? 'text-xl sm:text-2xl'
                  : 'text-2xl sm:text-3xl md:text-4xl'
              } font-bold font-display tracking-tight ${headingClass}`}
            >
              Problem Statement
            </h3>
            {project.problem.paragraphs && project.problem.paragraphs.length > 0 ? (
              project.problem.paragraphs.map((paragraph, idx) => (
                <p key={idx} className={bodyCopyClass}>
                  {paragraph}
                </p>
              ))
            ) : (
              <>
                <p className={bodyCopyClass}>{project.problem.context}</p>
                {project.problem.painPoints.length > 0 && (
                  <ul className={`list-disc pl-5 space-y-2.5 ${bodyCopyClass}`}>
                    {project.problem.painPoints.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                )}
              </>
            )}
          </div>
        </section>

        {/* 5. PERSONAS */}
        <section>
          {renderEyebrow(sectionNumbers.personas, 'PERSONAS', true)}
          <h2
            className={`text-2xl sm:text-3xl md:text-4xl font-bold font-display tracking-tight mb-4 ${headingClass}`}
          >
            Personas
          </h2>
          <div className="space-y-3 max-w-4xl mb-7">
            {(project.personasIntro && project.personasIntro.length > 0
              ? project.personasIntro
              : [
                  "We wanted to form a deeper understanding of our users' goals, needs, experiences, and behaviours. So, we created personas representing our core user segments and referenced them throughout the project to stay anchored in real user perspectives."
                ]
            ).map((paragraph, idx) => (
              <p key={idx} className={bodyCopyClass}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {project.personas.map((persona) => (
              <PersonaCard key={persona.name} persona={persona} isLight={isLight} />
            ))}
          </div>
        </section>

        {/* 6. USER FLOW */}
        <section>
          {renderEyebrow(sectionNumbers.userFlow, 'USER FLOW')}
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold font-display tracking-tight ${headingClass}`}
            >
              User flow
            </h2>
            {project.userFlow.image && (
              <span
                className={`text-xs font-mono ${
                  isLight ? 'text-zinc-500' : 'text-zinc-400'
                }`}
              >
                Click diagram to inspect full size
              </span>
            )}
          </div>

          {project.userFlow.intro && (
            <p className={`${bodyCopyClass} max-w-4xl mb-6`}>{project.userFlow.intro}</p>
          )}

          {project.userFlow.image ? (
            <button
              type="button"
              onClick={() =>
                setActiveDiagram({
                  title: `${project.title} — User Flow`,
                  image: project.userFlow.image!,
                  description: project.userFlow.intro
                })
              }
              className={`group relative block w-full rounded-2xl border overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3370DB] ${
                isLight
                  ? 'bg-white border-zinc-200/90 shadow-xs'
                  : 'bg-zinc-900 border-zinc-800'
              }`}
              aria-label={`Expand ${project.title} User Flow diagram`}
            >
              <img
                src={project.userFlow.image}
                alt={`${project.title} User Flow diagram`}
                loading="lazy"
                className="w-full h-auto object-contain transition-transform duration-300 ease-out group-hover:scale-[1.01]"
              />
              <span
                className={`absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium shadow-sm transition-opacity ${
                  isLight
                    ? 'bg-white/95 border-zinc-200 text-zinc-800'
                    : 'bg-zinc-900/95 border-zinc-700 text-zinc-200'
                }`}
                aria-hidden="true"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Inspect</span>
              </span>
            </button>
          ) : (
            <UserFlowDiagram flow={project.userFlow} isLight={isLight} />
          )}
        </section>

        {/* 6B. INFORMATION ARCHITECTURE */}
        {project.informationArchitecture && (
          <section>
            {renderEyebrow(sectionNumbers.ia, 'INFORMATION ARCHITECTURE', true)}
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
              <h2
                className={`text-2xl sm:text-3xl md:text-4xl font-bold font-display tracking-tight ${headingClass}`}
              >
                Information Architecture
              </h2>
              <span
                className={`text-xs font-mono ${
                  isLight ? 'text-zinc-500' : 'text-zinc-400'
                }`}
              >
                Click diagram to inspect full size
              </span>
            </div>

            {project.informationArchitecture.intro && (
              <p className={`${bodyCopyClass} max-w-4xl mb-6`}>
                {project.informationArchitecture.intro}
              </p>
            )}

            <button
              type="button"
              onClick={() =>
                setActiveDiagram({
                  title: `${project.title} — Information Architecture`,
                  image: project.informationArchitecture!.image,
                  description: project.informationArchitecture!.intro
                })
              }
              className={`group relative block w-full rounded-2xl border overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3370DB] ${
                isLight
                  ? 'bg-white border-zinc-200/90 shadow-xs'
                  : 'bg-zinc-900 border-zinc-800'
              }`}
              aria-label={`Expand ${project.title} Information Architecture diagram`}
            >
              <img
                src={project.informationArchitecture.image}
                alt={`${project.title} Information Architecture diagram`}
                loading="lazy"
                className="w-full max-h-[640px] h-auto mx-auto object-contain p-3 sm:p-5 transition-transform duration-300 ease-out group-hover:scale-[1.01]"
              />
              <span
                className={`absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium shadow-sm transition-opacity ${
                  isLight
                    ? 'bg-white/95 border-zinc-200 text-zinc-800'
                    : 'bg-zinc-900/95 border-zinc-700 text-zinc-200'
                }`}
                aria-hidden="true"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Inspect</span>
              </span>
            </button>
          </section>
        )}

        {/* 7. LOW-FIDELITY WIREFRAME */}
        <section>
          {renderEyebrow(sectionNumbers.wireframes, 'WIREFRAMES')}
          <h2
            className={`text-2xl sm:text-3xl md:text-4xl font-bold font-display tracking-tight mb-4 ${headingClass}`}
          >
            Low-fidelity wireframe
          </h2>
          <p className={`${bodyCopyClass} max-w-4xl`}>{project.wireframes.intro}</p>

          <LowFidelityWireframes
            screens={project.wireframes.screens}
            isLight={isLight}
            useIPhoneMockup={project.wireframes.useIPhoneMockup}
            sheetLayout={project.wireframes.sheetLayout}
            onInspectImage={(item) =>
              setActiveDiagram({
                title: `${project.title} — ${item.title}`,
                image: item.image
              })
            }
          />
        </section>

        {/* 8. STYLE GUIDE & DESIGN SYSTEM */}
        <section>
          {renderEyebrow(sectionNumbers.designSystem, 'DESIGN SYSTEM', true)}
          <h2
            className={`text-2xl sm:text-3xl md:text-4xl font-bold font-display tracking-tight mb-4 ${headingClass}`}
          >
            Style guide &amp; Design system
          </h2>
          <p className={`${bodyCopyClass} max-w-4xl`}>{project.designSystem.intro}</p>

          <StyleGuideBoard project={project} isLight={isLight} />

          {project.designSystem.image && (
            <div className="mt-7 space-y-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3
                  className={`text-sm sm:text-base font-semibold ${
                    isLight ? 'text-zinc-900' : 'text-white'
                  }`}
                >
                  Component Library &amp; Style Sheet
                </h3>
                <span
                  className={`text-xs font-mono ${
                    isLight ? 'text-zinc-500' : 'text-zinc-400'
                  }`}
                >
                  Click sheet to inspect full size
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  setActiveDiagram({
                    title: `${project.title} — Component Library & Style Guide`,
                    image: project.designSystem.image!,
                    description: project.designSystem.intro
                  })
                }
                className={`group relative block w-full rounded-2xl border overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3370DB] ${
                  isLight
                    ? 'bg-white border-zinc-200/90 shadow-xs'
                    : 'bg-zinc-900 border-zinc-800'
                }`}
                aria-label={`Expand ${project.title} Component Library and Style Guide`}
              >
                <img
                  src={project.designSystem.image}
                  alt={`${project.title} Component Library and Style Guide`}
                  loading="lazy"
                  className="w-full h-auto object-contain transition-transform duration-300 ease-out group-hover:scale-[1.01]"
                />
                <span
                  className={`absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium shadow-sm transition-opacity ${
                    isLight
                      ? 'bg-white/95 border-zinc-200 text-zinc-800'
                      : 'bg-zinc-900/95 border-zinc-700 text-zinc-200'
                  }`}
                  aria-hidden="true"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Inspect</span>
                </span>
              </button>
            </div>
          )}
        </section>

        {/* 9. HI-FIDELITY / DESIGN SOLUTION */}
        <section id="cs-hifidelity" className="scroll-mt-32 space-y-8">
          <div>
            {renderEyebrow(sectionNumbers.hiFidelity, 'HI-FIDELITY')}
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold font-display tracking-tight mb-4 ${headingClass}`}
            >
              Hi-Fidelity / Design Solution
            </h2>
            <p className={`${bodyCopyClass} max-w-4xl`}>{project.solution.strategy}</p>
          </div>

          {/* Primary High-Fidelity Showcase (Only when no dedicated heroMockupImage is already framing the app above) */}
          {!project.heroMockupImage && (
            <div
              style={
                !isLight && project.previewDarkBg
                  ? {
                      background: project.previewDarkBg,
                      borderColor: project.previewDarkBorder
                    }
                  : undefined
              }
              className={`relative rounded-3xl overflow-hidden border px-6 py-8 sm:px-10 sm:py-12 flex items-center justify-center ${
                isLight
                  ? 'bg-gradient-to-b from-zinc-100 via-zinc-50 to-white border-zinc-200/90 shadow-xs'
                  : 'bg-gradient-to-b from-[#151720] via-[#0f1016] to-[#09090b] border-zinc-800/80 shadow-2xl'
              }`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                  background: `radial-gradient(circle at 50% 45%, ${primaryAccent}22, transparent 70%)`
                }}
              />
              <img
                src={project.previewImage}
                alt={`${project.title} high-fidelity design solution`}
                className="relative z-10 w-full h-auto max-h-[520px] object-contain rounded-2xl drop-shadow-xl"
              />
            </div>
          )}

          {/* Multi-Screen High-Fidelity Breakdown Gallery */}
          {solutionScreens.length > 0 && (
            <div className="pt-2 space-y-6">
              <div className="flex items-baseline justify-between gap-4">
                <h3
                  className={`text-lg sm:text-xl font-bold font-display tracking-tight ${headingClass}`}
                >
                  Key Interface Screens
                </h3>
                <span
                  className={`text-xs font-mono tabular-nums ${
                    isLight ? 'text-zinc-500' : 'text-zinc-400'
                  }`}
                >
                  {solutionScreens.length} screens · Click to inspect
                </span>
              </div>

              <div className="flex flex-wrap justify-center gap-6">
                {solutionScreens.map((screen, idx) => (
                  <div
                    key={screen.title}
                    className={`group w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] rounded-2xl border overflow-hidden flex flex-col transition-colors ${
                      isLight
                        ? 'bg-white border-zinc-200/90 shadow-2xs hover:border-zinc-300'
                        : 'bg-[#111216] border-zinc-800 hover:border-zinc-700'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveScreenIndex(idx)}
                      className={`relative w-full px-6 pt-8 pb-7 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3370DB] ${
                        isLight
                          ? 'bg-[#f4f5f4]'
                          : 'bg-gradient-to-b from-[#131722] to-[#0b0c10]'
                      }`}
                      aria-label={`Inspect ${screen.title} screen`}
                    >
                      {project.solution.useIPhoneMockup ? (
                        <IPhoneMockup
                          src={screen.image}
                          alt={`${project.title} — ${screen.title} screen`}
                          className="transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                        />
                      ) : (
                        <img
                          src={screen.image}
                          alt={`${project.title} — ${screen.title} screen`}
                          loading="lazy"
                          className="max-h-[320px] sm:max-h-[340px] max-w-full w-auto h-auto object-contain rounded-xl drop-shadow-md transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                        />
                      )}
                      <span
                        className={`absolute top-3.5 right-3.5 p-2 rounded-lg border opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity ${
                          isLight
                            ? 'bg-white/90 border-zinc-200 text-zinc-700'
                            : 'bg-zinc-900/90 border-zinc-700 text-zinc-300'
                        }`}
                        aria-hidden="true"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </span>
                    </button>

                    <div className="p-5 sm:p-6 flex-1 flex flex-col gap-2">
                      <div className="flex items-baseline gap-2.5">
                        <span
                          className="text-xs font-mono font-bold tabular-nums shrink-0"
                          style={{ color: eyebrowPrimaryColor }}
                        >
                          0{idx + 1}
                        </span>
                        <h4
                          className={`text-base font-bold font-display tracking-tight ${headingClass}`}
                        >
                          {screen.title}
                        </h4>
                      </div>
                      <p
                        className={`text-xs sm:text-sm leading-[1.65] ${
                          isLight ? 'text-zinc-600' : 'text-[#B4B4BC]'
                        }`}
                      >
                        {screen.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Key Designed Solution Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {project.solution.features.map((feat, idx) => (
              <div
                key={feat.name}
                className={`rounded-xl border p-5 sm:p-6 space-y-2 ${
                  isLight
                    ? 'bg-white border-zinc-200/90 shadow-2xs'
                    : 'bg-[#111216] border-zinc-800/90'
                }`}
              >
                <span
                  className="text-xs font-mono font-bold tabular-nums block"
                  style={{ color: eyebrowPrimaryColor }}
                >
                  0{idx + 1}
                </span>
                <h3
                  className={`text-sm sm:text-base font-bold leading-snug ${headingClass}`}
                >
                  {feat.name}
                </h3>
                <p
                  className={`text-xs sm:text-sm leading-[1.65] ${
                    isLight ? 'text-zinc-600' : 'text-[#B4B4BC]'
                  }`}
                >
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 10. PROTOTYPE AND TESTING */}
        {hasPrototypeSection && project.prototypeTesting && (
          <section id="cs-prototype" className="scroll-mt-32 space-y-5 max-w-4xl">
            <div>
              {renderEyebrow(sectionNumbers.prototype, 'PROTOTYPE & TESTING', true)}
              <h2
                className={`text-2xl sm:text-3xl md:text-4xl font-bold font-display tracking-tight ${headingClass}`}
              >
                Prototype and Testing
              </h2>
            </div>

            {project.prototypeTesting.paragraphs.map((paragraph, idx) => (
              <p key={idx} className={bodyCopyClass}>
                {paragraph}
              </p>
            ))}

            {project.prototypeTesting.links && project.prototypeTesting.links.length > 0 ? (
              <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.prototypeTesting.links.map((proto) => (
                  <a
                    key={proto.label}
                    href={proto.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group rounded-xl border p-5 flex items-start justify-between gap-4 transition-colors ${
                      isLight
                        ? 'bg-white border-zinc-200/90 hover:border-zinc-300 shadow-2xs'
                        : 'bg-[#111216] border-zinc-800 hover:border-[#3370DB]/60'
                    }`}
                  >
                    <div className="space-y-1.5 min-w-0">
                      <span
                        className="text-sm sm:text-[15px] font-bold font-display block group-hover:underline underline-offset-4"
                        style={{ color: eyebrowPrimaryColor }}
                      >
                        {proto.label}
                      </span>
                      {proto.description && (
                        <span
                          className={`text-xs leading-relaxed block ${
                            isLight ? 'text-zinc-600' : 'text-[#B4B4BC]'
                          }`}
                        >
                          {proto.description}
                        </span>
                      )}
                    </div>
                    <ExternalLink
                      className="w-4 h-4 shrink-0 mt-0.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: eyebrowPrimaryColor }}
                    />
                  </a>
                ))}
              </div>
            ) : project.prototypeTesting.liveLink ? (
              <div className="pt-2 flex flex-wrap items-center gap-2 text-sm">
                <span className={`font-medium ${isLight ? 'text-zinc-900' : 'text-white'}`}>
                  Link:
                </span>
                <a
                  href={project.prototypeTesting.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:opacity-80 transition-opacity break-all"
                  style={{ color: eyebrowPrimaryColor }}
                >
                  <span>{project.prototypeTesting.liveLink}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            ) : (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex items-center gap-1.5 text-sm font-medium underline underline-offset-4 hover:opacity-80 transition-opacity cursor-pointer"
                  style={{ color: eyebrowPrimaryColor }}
                >
                  <span>Request Interactive Figma Prototype Walkthrough</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </section>
        )}

        {/* 11. TAKEAWAYS */}
        <section id="cs-takeaways" className="scroll-mt-32 space-y-5 max-w-4xl">
          <div>
            {renderEyebrow(sectionNumbers.takeaways, 'TAKEAWAYS')}
            <h2
              className={`text-2xl sm:text-3xl md:text-4xl font-bold font-display tracking-tight ${headingClass}`}
            >
              Takeaways
            </h2>
          </div>
          {project.results.takeaways.map((paragraph, idx) => (
            <p key={idx} className={bodyCopyClass}>
              {paragraph}
            </p>
          ))}
        </section>

        {/* 12. THANK YOU CLOSING */}
        <div className="py-12 sm:py-20 text-center">
          <p
            className="text-3xl sm:text-4xl md:text-5xl font-black font-display tracking-[0.22em] uppercase"
            style={{ color: primaryAccent }}
          >
            THANK YOU.
          </p>
        </div>

        {/* Project Next / Prev Navigation */}
        <footer
          className={`border-t pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 ${
            isLight ? 'border-zinc-200' : 'border-zinc-800/80'
          }`}
        >
          <button
            type="button"
            onClick={() => onSelectProject(prevProject.id)}
            className={`w-full sm:w-auto sm:min-w-[220px] px-7 py-5 rounded-xl border text-left transition-colors cursor-pointer group ${
              isLight
                ? 'bg-[#fef9ee] hover:bg-[#f8ebd0] border-[#e6d2ab] hover:border-[#cfa968] shadow-2xs'
                : 'bg-[#1c150a]/90 hover:bg-[#2b200f] border-[#453318] hover:border-[#6b4f24]'
            }`}
          >
            <span
              className={`text-[11px] font-mono block mb-1 ${
                isLight ? 'text-[#7a5b2c]' : 'text-[#c9a870]'
              }`}
            >
              Previous Project
            </span>
            <div
              className={`flex items-center gap-2 text-sm font-semibold ${
                isLight ? 'text-[#1d1407]' : 'text-[#fdf4e2]'
              }`}
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span>{prevProject.title}</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject.id)}
            className={`w-full sm:w-auto sm:min-w-[220px] px-7 py-5 rounded-xl border text-right transition-colors cursor-pointer group ${
              isLight
                ? 'bg-[#fef9ee] hover:bg-[#f8ebd0] border-[#e6d2ab] hover:border-[#cfa968] shadow-2xs'
                : 'bg-[#1c150a]/90 hover:bg-[#2b200f] border-[#453318] hover:border-[#6b4f24]'
            }`}
          >
            <span
              className={`text-[11px] font-mono block mb-1 ${
                isLight ? 'text-[#7a5b2c]' : 'text-[#c9a870]'
              }`}
            >
              Next Project
            </span>
            <div
              className={`flex items-center justify-end gap-2 text-sm font-semibold ${
                isLight ? 'text-[#1d1407]' : 'text-[#fdf4e2]'
              }`}
            >
              <span>{nextProject.title}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
          </button>
        </footer>
      </article>

      {/* Fullscreen High-Fidelity Screen Lightbox */}
      {activeScreenIndex !== null && solutionScreens[activeScreenIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} — ${solutionScreens[activeScreenIndex].title}`}
          onClick={() => setActiveScreenIndex(null)}
          className="fixed inset-0 z-50 bg-zinc-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-4xl rounded-2xl border overflow-hidden grid grid-cols-1 md:grid-cols-12 ${
              isLight
                ? 'bg-white border-zinc-200 text-zinc-900'
                : 'bg-zinc-900 border-zinc-800 text-zinc-100'
            }`}
          >
            <button
              type="button"
              onClick={() => setActiveScreenIndex(null)}
              className={`absolute top-4 right-4 z-10 p-2 rounded-lg border transition-colors cursor-pointer ${
                isLight
                  ? 'bg-[#fef9ee]/95 hover:bg-[#f8ebd0] border-[#e6d2ab] text-[#1d1407]'
                  : 'bg-[#1c150a]/95 hover:bg-[#2b200f] border-[#453318] text-[#fdf4e2]'
              }`}
              aria-label="Close screen preview"
            >
              <X className="w-4 h-4" />
            </button>

            <div
              className={`md:col-span-6 p-6 sm:p-8 flex items-center justify-center ${
                isLight
                  ? 'bg-[#f4f5f4]'
                  : 'bg-gradient-to-b from-[#131722] to-[#09090b]'
              }`}
            >
              {project.solution.useIPhoneMockup ? (
                <IPhoneMockup
                  src={solutionScreens[activeScreenIndex].image}
                  alt={`${project.title} — ${solutionScreens[activeScreenIndex].title}`}
                  size="lightbox"
                />
              ) : (
                <img
                  src={solutionScreens[activeScreenIndex].image}
                  alt={`${project.title} — ${solutionScreens[activeScreenIndex].title}`}
                  className="max-h-[70vh] w-auto object-contain drop-shadow-xl"
                />
              )}
            </div>

            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3 pt-2 pr-8">
                <div
                  className={`flex items-center gap-2 text-xs font-mono tabular-nums ${
                    isLight ? 'text-zinc-500' : 'text-zinc-400'
                  }`}
                >
                  <span>{project.title}</span>
                  <span>·</span>
                  <span>
                    0{activeScreenIndex + 1} / 0{solutionScreens.length}
                  </span>
                </div>
                <h3
                  className={`text-2xl sm:text-3xl font-bold font-display tracking-tight ${headingClass}`}
                >
                  {solutionScreens[activeScreenIndex].title}
                </h3>
                <p className={bodyCopyClass}>
                  {solutionScreens[activeScreenIndex].description}
                </p>
              </div>

              {solutionScreens.length > 1 && (
                <div
                  className={`flex items-center justify-between pt-4 border-t ${
                    isLight ? 'border-zinc-200' : 'border-zinc-800'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setActiveScreenIndex(
                        (activeScreenIndex - 1 + solutionScreens.length) %
                          solutionScreens.length
                      )
                    }
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                      isLight
                        ? 'bg-[#fef9ee] hover:bg-[#f8ebd0] border-[#e6d2ab] text-[#1d1407]'
                        : 'bg-[#1c150a] hover:bg-[#2b200f] border-[#453318] text-[#fdf4e2]'
                    }`}
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveScreenIndex(
                        (activeScreenIndex + 1) % solutionScreens.length
                      )
                    }
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                      isLight
                        ? 'bg-[#fef9ee] hover:bg-[#f8ebd0] border-[#e6d2ab] text-[#1d1407]'
                        : 'bg-[#1c150a] hover:bg-[#2b200f] border-[#453318] text-[#fdf4e2]'
                    }`}
                  >
                    <span>Next</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Diagram Inspection Lightbox (User Flow / Information Architecture / Design System) */}
      {activeDiagram && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeDiagram.title}
          onClick={() => setActiveDiagram(null)}
          className="fixed inset-0 z-50 bg-zinc-950/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-6xl max-h-[92vh] rounded-2xl border flex flex-col overflow-hidden ${
              isLight
                ? 'bg-white border-zinc-200 text-zinc-900'
                : 'bg-zinc-900 border-zinc-800 text-zinc-100'
            }`}
          >
            <div
              className={`px-5 py-3.5 border-b flex items-center justify-between gap-4 shrink-0 ${
                isLight ? 'border-zinc-200' : 'border-zinc-800'
              }`}
            >
              <div className="min-w-0">
                <h3 className="text-sm sm:text-base font-bold font-display truncate">
                  {activeDiagram.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveDiagram(null)}
                className={`p-1.5 rounded-lg border transition-colors cursor-pointer shrink-0 ${
                  isLight
                    ? 'bg-[#fef9ee] hover:bg-[#f8ebd0] border-[#e6d2ab] text-[#1d1407]'
                    : 'bg-[#1c150a] hover:bg-[#2b200f] border-[#453318] text-[#fdf4e2]'
                }`}
                aria-label="Close diagram preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="overflow-auto p-3 sm:p-5 flex-1 flex items-start justify-center bg-zinc-100 dark:bg-zinc-950">
              <img
                src={activeDiagram.image}
                alt={activeDiagram.title}
                className="max-w-full h-auto rounded-lg shadow-md"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
