/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectShowcase } from './components/ProjectShowcase';
import { PlaygroundSection, PlaygroundLightbox } from './components/PlaygroundSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CaseStudyDetail } from './components/CaseStudyDetail';
import { ResumeModal } from './components/ResumeModal';
import { NotFoundPage } from './components/NotFoundPage';
import {
  AmbientCursorGlow,
  EASE_OUT_EXPO,
  FloatingBackToTop,
  ScrollProgressBar,
} from './components/MotionPrimitives';
import { PORTFOLIO_DATA } from './data/portfolioData';

const isHomePath = (path: string) => {
  const normalized = path.replace(/\/+$/, '') || '/';
  return normalized === '/' || normalized === '/index.html';
};

export default function App() {
  // Default to light version as requested
  const [theme, setTheme] = useState<'dark' | 'light'>('light');
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedPlaygroundId, setSelectedPlaygroundId] = useState<string | null>(null);
  const [showResume, setShowResume] = useState(false);

  const isNotFound = !isHomePath(pathname);

  // Initialize theme from storage if user has an explicit preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('martins_portfolio_theme') as 'dark' | 'light' | null;
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  // Update DOM and local storage when theme changes
  useEffect(() => {
    localStorage.setItem('martins_portfolio_theme', theme);
    if (theme === 'light') {
      document.documentElement.classList.add('light-mode');
      document.body.classList.remove('bg-[#09090b]', 'text-[#f4f4f5]');
      document.body.classList.add('bg-[#fafaf9]', 'text-[#18181b]');
    } else {
      document.documentElement.classList.remove('light-mode');
      document.body.classList.remove('bg-[#fafaf9]', 'text-[#18181b]');
      document.body.classList.add('bg-[#09090b]', 'text-[#f4f4f5]');
    }
  }, [theme]);

  // Sync modals & route path with URL hash and browser Back / Forward navigation
  useEffect(() => {
    const syncFromUrl = () => {
      setPathname(window.location.pathname);
      const hash = window.location.hash;
      if (hash.startsWith('#project-')) {
        const pId = hash.replace('#project-', '');
        const exists = PORTFOLIO_DATA.projects.some((p) => p.id === pId);
        setSelectedProjectId(exists ? pId : null);
        setSelectedPlaygroundId(null);
      } else if (hash.startsWith('#playground-')) {
        const pgId = hash.replace('#playground-', '');
        const exists = (PORTFOLIO_DATA.playgroundItems || []).some(
          (item) => item.id === pgId && Boolean(item.image)
        );
        setSelectedPlaygroundId(exists ? pgId : null);
        setSelectedProjectId(null);
      } else {
        setSelectedProjectId(null);
        setSelectedPlaygroundId(null);
      }
    };

    syncFromUrl();
    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
    };
  }, []);

  const handleSelectProject = useCallback((projectId: string) => {
    setSelectedPlaygroundId(null);
    setShowResume(false);
    setSelectedProjectId(projectId);
    window.history.pushState({ projectId }, '', `#project-${projectId}`);
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProjectId(null);
    document.body.style.overflow = '';
    if (window.location.hash.startsWith('#project-')) {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search
      );
    }
  }, []);

  const handleSelectPlayground = useCallback((itemId: string) => {
    setSelectedProjectId(null);
    setShowResume(false);
    setSelectedPlaygroundId(itemId);
    const targetHash = `#playground-${itemId}`;
    if (window.location.hash.startsWith('#playground-')) {
      // Switching Next/Prev inside the lightbox replaces hash so one Back click closes the modal
      window.history.replaceState({ playgroundId: itemId }, '', targetHash);
    } else {
      window.history.pushState({ playgroundId: itemId }, '', targetHash);
    }
  }, []);

  const handleClosePlayground = useCallback(() => {
    setSelectedPlaygroundId(null);
    document.body.style.overflow = '';
    if (window.location.hash.startsWith('#playground-')) {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search
      );
    }
  }, []);

  const selectedProject = selectedProjectId
    ? PORTFOLIO_DATA.projects.find((p) => p.id === selectedProjectId)
    : null;

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      const wasOverlayOpen =
        Boolean(selectedProjectId) || Boolean(selectedPlaygroundId) || showResume;
      const wasNotFound = !isHomePath(window.location.pathname);

      setSelectedProjectId(null);
      setSelectedPlaygroundId(null);
      setShowResume(false);
      document.body.style.overflow = '';

      if (wasNotFound) {
        window.history.pushState(null, '', `/#${sectionId}`);
        setPathname('/');
      } else if (
        window.location.hash.startsWith('#project-') ||
        window.location.hash.startsWith('#playground-')
      ) {
        window.history.replaceState(
          null,
          '',
          window.location.pathname + window.location.search
        );
      }

      const scrollTarget = () => {
        const target = document.getElementById(sectionId);
        if (target) {
          const headerOffset = 80;
          const elementTop = target.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({
            top: Math.max(0, elementTop - headerOffset),
            behavior: 'smooth',
          });
        }
      };

      if (wasOverlayOpen || wasNotFound) {
        requestAnimationFrame(() => requestAnimationFrame(scrollTarget));
      } else {
        scrollTarget();
      }
    },
    [selectedProjectId, selectedPlaygroundId, showResume]
  );

  const scrollToContact = useCallback(() => {
    handleNavigateSection('contact');
  }, [handleNavigateSection]);

  const handleGoHome = useCallback(() => {
    const wasOverlayOpen =
      Boolean(selectedProjectId) || Boolean(selectedPlaygroundId) || showResume;
    const wasNotFound = !isHomePath(window.location.pathname);

    setSelectedProjectId(null);
    setSelectedPlaygroundId(null);
    setShowResume(false);
    document.body.style.overflow = '';

    if (wasNotFound) {
      window.history.pushState(null, '', '/');
      setPathname('/');
    } else if (window.location.hash) {
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search
      );
    }

    if (wasOverlayOpen || wasNotFound) {
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: 'auto' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedProjectId, selectedPlaygroundId, showResume]);

  const hasAnyModalOpen =
    Boolean(selectedProject) || Boolean(selectedPlaygroundId) || showResume;

  return (
    <div
      className={`relative min-h-[100svh] transition-colors duration-200 ${
        theme === 'light'
          ? 'bg-[#fafaf9] text-[#18181b]'
          : 'bg-[#09090b] text-[#f4f4f5]'
      }`}
    >
      {/* Global spring scroll progress bar & desktop cursor spotlight */}
      <ScrollProgressBar theme={theme} />
      <AmbientCursorGlow theme={theme} />

      {/* Background page wrapper hidden from screen readers when modal overlays are active */}
      <div aria-hidden={hasAnyModalOpen}>
        {/* Header with Top Bar Contract */}
        <Header
          theme={theme}
          onToggleTheme={() =>
            setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
          }
          onOpenContact={scrollToContact}
          onOpenResume={() => {
            setSelectedProjectId(null);
            setSelectedPlaygroundId(null);
            setShowResume(true);
          }}
          onGoHome={handleGoHome}
          onNavigateSection={handleNavigateSection}
        />

        <main className="relative z-[2]">
          {isNotFound ? (
            <NotFoundPage
              theme={theme}
              pathname={pathname}
              onGoHome={handleGoHome}
            />
          ) : (
            <>
              {/* Hero Section */}
              <Hero theme={theme} onOpenContact={scrollToContact} />

              {/* Selected Works Showcase */}
              <ProjectShowcase
                theme={theme}
                onSelectProject={handleSelectProject}
              />

              {/* Playground Visual Explorations */}
              <PlaygroundSection
                theme={theme}
                onSelectPlaygroundItem={handleSelectPlayground}
              />

              {/* Experience & Learning Journey */}
              <ExperienceTimeline
                theme={theme}
                onSelectProject={handleSelectProject}
              />

              {/* About Martins */}
              <AboutSection
                theme={theme}
                onOpenContact={scrollToContact}
                onOpenResume={() => setShowResume(true)}
              />

              {/* Contact & Inquiries */}
              <ContactSection theme={theme} />
            </>
          )}
        </main>

        {/* Footer */}
        <Footer
          theme={theme}
          onOpenContact={scrollToContact}
          onGoHome={handleGoHome}
        />
      </div>

      {/* Spring Floating Back-to-Top Pill */}
      <FloatingBackToTop theme={theme} hidden={hasAnyModalOpen || isNotFound} />

      {/* Playground Lightbox rendered outside <main> stacking context at z-[100] */}
      <PlaygroundLightbox
        theme={theme}
        activeItemId={selectedPlaygroundId}
        onSelectItem={handleSelectPlayground}
        onClose={handleClosePlayground}
        onGoHome={handleGoHome}
      />

      {/* Deep-Dive Case Study Modal with smooth enter/exit motion */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key={selectedProject.id}
            initial={{ opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            className="fixed inset-0 z-50"
          >
            <CaseStudyDetail
              project={selectedProject}
              theme={theme}
              onClose={handleCloseProject}
              onGoHome={handleGoHome}
              onSelectProject={handleSelectProject}
              onOpenContact={() => {
                handleCloseProject();
                setTimeout(scrollToContact, 150);
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Resume Modal */}
      {showResume && (
        <ResumeModal theme={theme} onClose={() => setShowResume(false)} />
      )}
    </div>
  );
}
