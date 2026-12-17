import React, { useState, useEffect } from 'react';
import {
  Sun,
  Moon,
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface HeaderProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenContact: () => void;
  onOpenResume: () => void;
  onGoHome: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  theme,
  onToggleTheme,
  onOpenContact,
  onOpenResume,
  onGoHome,
  onNavigateSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isLight = theme === 'light';

  // Close menu on Escape and lock body scroll while full-screen mobile drawer is open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen]);

  const mobileNavLinks = [
    { label: 'Works', targetId: 'work', href: '#work' },
    { label: 'Playground', targetId: 'playground', href: '#playground' },
    { label: 'Experience', targetId: 'experience', href: '#experience' },
    { label: 'About', targetId: 'about', href: '#about' },
    { label: 'Contact', targetId: 'contact', href: '#contact' },
  ];

  const handleDesktopNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    onNavigateSection(targetId);
  };

  const handleMobileNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    document.body.style.overflow = '';
    setMobileMenuOpen(false);
    setTimeout(() => {
      onNavigateSection(targetId);
    }, 80);
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (mobileMenuOpen) {
      document.body.style.overflow = '';
      setMobileMenuOpen(false);
    }
    onGoHome();
  };

  return (
    <>
      <header
        className={`sticky top-0 z-30 w-full backdrop-blur-md border-b transition-colors duration-200 ${
          isLight
            ? 'bg-[#fafaf9]/90 border-zinc-200/80 text-zinc-800'
            : 'bg-[#09090b]/85 border-zinc-800/80 text-zinc-200'
        }`}
      >
        <div className="w-full px-5 sm:px-8 md:px-12 lg:px-[90px] h-[68px] md:h-[72px] flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Clean Wordmark on the left (mobile + desktop) */}
          <a
            href="/"
            onClick={handleLogoClick}
            className={`inline-flex items-center min-h-[44px] text-lg font-bold tracking-tight font-display whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              isLight
                ? 'text-zinc-950 hover:text-amber-600'
                : 'text-white hover:text-amber-400'
            }`}
          >
            Otuya Martins
          </a>

          {/* Zone 2: Desktop & Tablet nav links */}
          <nav
            className={`hidden md:flex items-center gap-8 text-sm font-medium ${
              isLight ? 'text-zinc-600' : 'text-zinc-400'
            }`}
          >
            <a
              href="#work"
              onClick={(e) => handleDesktopNavClick(e, 'work')}
              className={`relative py-1 transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 hover:after:w-full after:transition-all after:duration-200 ${
                isLight
                  ? 'hover:text-zinc-950 after:bg-amber-600'
                  : 'hover:text-white after:bg-amber-400'
              }`}
            >
              Works
            </a>
            <a
              href="#playground"
              onClick={(e) => handleDesktopNavClick(e, 'playground')}
              className={`relative py-1 transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 hover:after:w-full after:transition-all after:duration-200 ${
                isLight
                  ? 'hover:text-zinc-950 after:bg-amber-600'
                  : 'hover:text-white after:bg-amber-400'
              }`}
            >
              Playground
            </a>
            <a
              href="#experience"
              onClick={(e) => handleDesktopNavClick(e, 'experience')}
              className={`relative py-1 transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 hover:after:w-full after:transition-all after:duration-200 ${
                isLight
                  ? 'hover:text-zinc-950 after:bg-amber-600'
                  : 'hover:text-white after:bg-amber-400'
              }`}
            >
              Experience
            </a>
            <a
              href="#about"
              onClick={(e) => handleDesktopNavClick(e, 'about')}
              className={`relative py-1 transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 hover:after:w-full after:transition-all after:duration-200 ${
                isLight
                  ? 'hover:text-zinc-950 after:bg-amber-600'
                  : 'hover:text-white after:bg-amber-400'
              }`}
            >
              About
            </a>
          </nav>

          {/* Zone 3: Right controls — Mobile: Theme toggle + Hamburger; Desktop: Theme toggle + Let's Talk */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <motion.button
              type="button"
              onClick={onToggleTheme}
              whileHover={{ y: -1.5, scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              aria-label={`Switch to ${isLight ? 'dark' : 'light'} mode`}
              className={`w-11 h-11 min-w-[44px] min-h-[44px] md:w-auto md:h-auto md:p-3 rounded-full md:rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                isLight
                  ? 'bg-[#fef9ee] hover:bg-[#f8ebd0] border-[#e6d2ab] hover:border-[#cfa968] text-[#1d1407]'
                  : 'bg-[#1c150a] hover:bg-[#2b200f] border-[#453318] hover:border-[#6b4f24] text-[#fdf4e2] hover:text-[#fffaf0]'
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                {isLight ? (
                  <motion.span
                    key="moon"
                    initial={{ opacity: 0, rotate: -35, scale: 0.8 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 35, scale: 0.8 }}
                    transition={{ duration: 0.18 }}
                    className="block"
                  >
                    <Moon className="w-4 h-4 text-[#1d1407]" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="sun"
                    initial={{ opacity: 0, rotate: 35, scale: 0.8 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: -35, scale: 0.8 }}
                    transition={{ duration: 0.18 }}
                    className="block"
                  >
                    <Sun className="w-4 h-4 text-amber-400" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Mobile-only right-aligned circular Hamburger button */}
            <motion.button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              whileTap={{ scale: 0.93 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-hidden={mobileMenuOpen}
              tabIndex={mobileMenuOpen ? -1 : 0}
              className={`md:hidden w-11 h-11 min-w-[44px] min-h-[44px] rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                mobileMenuOpen ? 'pointer-events-none opacity-0' : ''
              } ${
                isLight
                  ? 'bg-[#fef9ee] hover:bg-[#f8ebd0] border-[#e6d2ab] text-[#1d1407]'
                  : 'bg-[#1c150a] hover:bg-[#2b200f] border-[#453318] text-[#fdf4e2]'
              }`}
            >
              <Menu className="w-4 h-4" />
            </motion.button>

            {/* Desktop primary CTA (mobile uses the prominent LET'S TALK pill inside the menu drawer) */}
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className={`hidden md:flex px-6 py-3 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 items-center gap-1.5 cursor-pointer shadow-sm ${
                isLight
                  ? 'text-[#fffbf2] bg-[#1d1407] hover:bg-[#31210b] shadow-[#1d1407]/15'
                  : 'text-[#1a1105] bg-[#fdf3de] hover:bg-[#f9e5bc] shadow-[#fdf3de]/10'
              }`}
            >
              <span>Let’s Talk</span>
            </motion.button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Navigation Drawer (rendered outside header backdrop-blur context) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
            className={`md:hidden fixed inset-0 z-[70] flex flex-col justify-between overflow-y-auto px-6 pt-5 pb-7 ${
              isLight
                ? 'bg-[#fafaf9] text-zinc-900'
                : 'bg-[#09090b] text-zinc-100'
            }`}
          >
            {/* Top Drawer Header: Uppercase Brand + Circular Close Button */}
            <div>
              <div className="flex items-center justify-between gap-4 pb-6">
                <a
                  href="#home"
                  onClick={handleLogoClick}
                  className={`font-mono text-sm font-bold tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                    isLight
                      ? 'text-zinc-950 hover:text-amber-600'
                      : 'text-white hover:text-amber-400'
                  }`}
                >
                  OTUYA MARTINS
                </a>

                <motion.button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  whileTap={{ scale: 0.92 }}
                  aria-label="Close navigation menu"
                  className={`w-11 h-11 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                    isLight
                      ? 'bg-[#fef9ee] hover:bg-[#f8ebd0] border-[#e6d2ab] text-[#1d1407]'
                      : 'bg-[#1c150a] hover:bg-[#2b200f] border-[#453318] text-[#fdf4e2]'
                  }`}
                >
                  <X className="w-4 h-4" />
                </motion.button>
              </div>

              {/* Navigation Card Stack */}
              <nav aria-label="Mobile sections" className="space-y-3">
                {mobileNavLinks.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleMobileNavClick(e, link.targetId)}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.28,
                      delay: 0.04 + idx * 0.045,
                      ease: EASE_OUT_EXPO,
                    }}
                    className={`group flex items-center justify-between w-full px-5 py-4 rounded-2xl border text-[15px] font-semibold transition-colors ${
                      isLight
                        ? 'bg-[#fef9ee]/85 hover:bg-[#f8ebd0] border-[#e6d2ab]/90 text-[#1d1407]'
                        : 'bg-[#1c150a]/85 hover:bg-[#2b200f] border-[#453318]/90 text-[#fdf4e2]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowRight
                      className={`w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 ${
                        isLight ? 'text-amber-700' : 'text-amber-400'
                      }`}
                    />
                  </motion.a>
                ))}

                {/* Interactive Resume Preview Entry */}
                <motion.button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setTimeout(onOpenResume, 140);
                  }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.28,
                    delay: 0.04 + mobileNavLinks.length * 0.045,
                    ease: EASE_OUT_EXPO,
                  }}
                  className={`group flex items-center justify-between w-full px-5 py-4 rounded-2xl border text-[15px] font-semibold transition-colors cursor-pointer ${
                    isLight
                      ? 'bg-[#fef9ee]/85 hover:bg-[#f8ebd0] border-[#e6d2ab]/90 text-[#1d1407]'
                      : 'bg-[#1c150a]/85 hover:bg-[#2b200f] border-[#453318]/90 text-[#fdf4e2]'
                  }`}
                >
                  <span>View Resume</span>
                  <ArrowUpRight
                    className={`w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      isLight ? 'text-amber-700' : 'text-amber-400'
                    }`}
                  />
                </motion.button>
              </nav>
            </div>

            {/* Bottom Utility & Action Stack */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.16, ease: EASE_OUT_EXPO }}
              className="mt-8 space-y-3"
            >
              {/* Theme Switcher Row */}
              <button
                type="button"
                onClick={onToggleTheme}
                className={`w-full min-h-[52px] px-5 py-4 rounded-2xl border flex items-center justify-between transition-colors cursor-pointer ${
                  isLight
                    ? 'bg-[#fef9ee]/85 hover:bg-[#f8ebd0] border-[#e6d2ab]/90 text-[#1d1407]'
                    : 'bg-[#1c150a]/85 hover:bg-[#2b200f] border-[#453318]/90 text-[#fdf4e2]'
                }`}
              >
                <span className="text-[15px] font-semibold">Theme</span>
                <span
                  className={`inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.12em] uppercase ${
                    isLight ? 'text-amber-700' : 'text-amber-400'
                  }`}
                >
                  {isLight ? (
                    <>
                      <span>LIGHT MODE</span>
                      <Sun className="w-3.5 h-3.5" />
                    </>
                  ) : (
                    <>
                      <span>DARK MODE</span>
                      <Moon className="w-3.5 h-3.5" />
                    </>
                  )}
                </span>
              </button>

              {/* Prominent Full-Width Primary CTA Pill */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setMobileMenuOpen(false);
                  setTimeout(onOpenContact, 140);
                }}
                className={`w-full min-h-[52px] py-4 px-6 rounded-full font-mono text-xs sm:text-sm font-bold tracking-[0.12em] uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm whitespace-nowrap ${
                  isLight
                    ? 'bg-[#1d1407] hover:bg-[#31210b] text-[#fffbf2] shadow-[#1d1407]/15'
                    : 'bg-[#fdf3de] hover:bg-[#f9e5bc] text-[#1a1105] shadow-[#fdf3de]/10'
                }`}
              >
                <span>LET’S TALK</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </motion.button>

              {/* Secondary Download Resume Action */}
              <a
                href={PORTFOLIO_DATA.personal.resumeUrl}
                download="Otuya_Martins_Resume.pdf"
                onClick={() => setMobileMenuOpen(false)}
                className={`w-full min-h-[52px] py-4 px-6 rounded-2xl border text-[15px] font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${
                  isLight
                    ? 'bg-[#fef9ee] hover:bg-[#f8ebd0] border-[#e6d2ab] text-[#1d1407]'
                    : 'bg-[#1c150a] hover:bg-[#2b200f] border-[#453318] text-[#fdf4e2]'
                }`}
              >
                <span>Download Resume</span>
                <ArrowDown className="w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
