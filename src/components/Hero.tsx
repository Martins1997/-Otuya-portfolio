import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  AmbientShaderBackground,
  EASE_OUT_EXPO,
  StatusPingDot,
} from './MotionPrimitives';
import { HeroProfileBadge } from './HeroProfileBadge';

interface HeroProps {
  theme?: 'dark' | 'light';
  onOpenContact: () => void;
}

type HoverWordKey = 'software' | 'understands' | 'person';

const WORD_ROTATIONS: Record<HoverWordKey, number> = {
  software: -3,
  understands: 2.5,
  person: -2,
};

const PREVIEW_SIZE = 108;
const PREVIEW_OFFSET_Y = 126;
const VIEWPORT_MARGIN = 16;

export const Hero: React.FC<HeroProps> = ({ theme = 'light', onOpenContact }) => {
  const { personal } = PORTFOLIO_DATA;
  const isLight = theme === 'light';
  const shouldReduceMotion = useReducedMotion();

  const [activeWord, setActiveWord] = useState<HoverWordKey | null>(null);
  const tapTimerRef = useRef<number | null>(null);

  // Smooth spring-tracked floating card coordinates
  const rawX = useMotionValue(-300);
  const rawY = useMotionValue(-300);
  const springX = useSpring(rawX, { stiffness: 280, damping: 24, mass: 0.55 });
  const springY = useSpring(rawY, { stiffness: 280, damping: 24, mass: 0.55 });

  const computeClampedPosition = (anchorX: number, anchorY: number) => {
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1200;
    const x = Math.min(
      Math.max(anchorX - PREVIEW_SIZE / 2, VIEWPORT_MARGIN),
      vw - PREVIEW_SIZE - VIEWPORT_MARGIN
    );
    const preferredTop = anchorY - PREVIEW_OFFSET_Y;
    const y = preferredTop < VIEWPORT_MARGIN ? anchorY + 28 : preferredTop;
    return { x, y };
  };

  const clearTapTimer = () => {
    if (tapTimerRef.current !== null) {
      window.clearTimeout(tapTimerRef.current);
      tapTimerRef.current = null;
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setActiveWord(null);
      clearTapTimer();
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTapTimer();
    };
  }, []);

  const handleWordMouseEnter = (
    word: HoverWordKey,
    e: React.MouseEvent<HTMLSpanElement>
  ) => {
    clearTapTimer();
    const { x, y } = computeClampedPosition(e.clientX, e.clientY);
    if (!activeWord) {
      // Snap immediately on first entry so the preview never flies in from offscreen
      rawX.jump(x);
      rawY.jump(y);
      springX.jump(x);
      springY.jump(y);
    } else {
      rawX.set(x);
      rawY.set(y);
    }
    setActiveWord(word);
  };

  const handleWordMouseMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    const { x, y } = computeClampedPosition(e.clientX, e.clientY);
    rawX.set(x);
    rawY.set(y);
  };

  const handleWordMouseLeave = () => {
    clearTapTimer();
    setActiveWord(null);
  };

  const handleWordClick = (
    word: HoverWordKey,
    e: React.MouseEvent<HTMLSpanElement>
  ) => {
    // Allow tap-to-preview cleanly on touch devices without breaking desktop hover
    const isCoarsePointer =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(pointer: coarse)').matches;
    if (!isCoarsePointer) return;

    e.stopPropagation();
    clearTapTimer();

    if (activeWord === word) {
      setActiveWord(null);
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const { x, y } = computeClampedPosition(
      rect.left + rect.width / 2,
      rect.top
    );
    rawX.jump(x);
    rawY.jump(y);
    springX.jump(x);
    springY.jump(y);
    setActiveWord(word);

    tapTimerRef.current = window.setTimeout(() => {
      setActiveWord(null);
      tapTimerRef.current = null;
    }, 2400);
  };

  const renderInteractiveWord = (word: HoverWordKey) => {
    const isActive = activeWord === word;

    return (
      <span
        onMouseEnter={(e) => handleWordMouseEnter(word, e)}
        onMouseMove={handleWordMouseMove}
        onMouseLeave={handleWordMouseLeave}
        onClick={(e) => handleWordClick(word, e)}
        className={`relative inline-block cursor-pointer transition-colors duration-200 ${
          isActive
            ? isLight
              ? 'text-amber-800'
              : 'text-amber-300'
            : ''
        }`}
      >
        {word}
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ scaleX: isActive ? 1 : 0 }}
          transition={
            shouldReduceMotion
              ? { duration: 0.01 }
              : { duration: 0.28, ease: EASE_OUT_EXPO }
          }
          className={`pointer-events-none absolute left-0 right-0 -bottom-[2px] md:-bottom-[4px] h-[3px] sm:h-[4px] rounded-full origin-left ${
            isLight ? 'bg-amber-600' : 'bg-amber-400'
          }`}
        />
      </span>
    );
  };

  const activeRotation = activeWord ? WORD_ROTATIONS[activeWord] : 0;

  return (
    <section
      id="home"
      className="relative min-h-[100svh] pt-12 pb-20 md:pt-16 md:pb-24 lg:pt-0 lg:pb-28 overflow-hidden"
    >
      {/* Interactive WebGL Simplex-Noise Fluid Shader Backdrop */}
      <AmbientShaderBackground theme={theme} />

      {/* Subtle contrast veil & static fallback ambient glow + grid */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 pointer-events-none ${
          isLight
            ? 'bg-gradient-to-b from-[#fafaf9]/55 via-[#fafaf9]/45 to-[#fafaf9]'
            : 'bg-gradient-to-b from-[#09090b]/40 via-[#09090b]/35 to-[#09090b]'
        }`}
      />
      <div
        aria-hidden="true"
        className={`absolute inset-0 pointer-events-none opacity-70 ${
          isLight ? 'ambient-glow-top-light' : 'ambient-glow-top'
        }`}
      />
      <div
        aria-hidden="true"
        className={`absolute inset-0 pointer-events-none opacity-40 ${
          isLight ? 'bg-grid-pattern-light' : 'bg-grid-pattern'
        }`}
      />

      {/* Floating Portrait Preview Card on Headline Word Hover */}
      <AnimatePresence>
        {activeWord && (
          <motion.div
            key="hero-word-preview-anchor"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            style={{
              x: shouldReduceMotion ? rawX : springX,
              y: shouldReduceMotion ? rawY : springY,
            }}
            className="fixed top-0 left-0 z-[65] pointer-events-none"
          >
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.9, y: 12, rotate: activeRotation }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, y: 0, rotate: activeRotation }
              }
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.9, y: 8, rotate: activeRotation * 0.5 }
              }
              transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
              className={`w-[96px] h-[96px] sm:w-[108px] sm:h-[108px] rounded-2xl p-1 border backdrop-blur-md ${
                isLight
                  ? 'bg-[#fef9ee]/95 border-[#e6d2ab] shadow-[0_18px_38px_-10px_rgba(29,20,7,0.26),0_0_0_1px_rgba(217,119,6,0.12)]'
                  : 'bg-[#1c150a]/95 border-[#453318] shadow-[0_20px_44px_-10px_rgba(0,0,0,0.8),0_0_20px_-4px_rgba(245,158,11,0.2)]'
              }`}
            >
              <div className="w-full h-full rounded-xl overflow-hidden bg-zinc-900">
                <img
                  src="/assets/aistudio/image_b9dfbee4.png"
                  alt=""
                  className="w-full h-full object-cover object-center scale-[1.18]"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 w-full px-5 sm:px-8 md:px-12 lg:px-[90px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 xl:gap-12 items-start">
          {/* Left Column: Availability, Interactive Headline, Subtext & CTAs */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="lg:col-span-7 xl:col-span-8 lg:pt-20"
          >
            {/* Availability & Location tag with dual-layer ping pulse */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.08, ease: EASE_OUT_EXPO }}
              className={`inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full text-xs font-mono mb-8 backdrop-blur-md border shadow-xs ${
                isLight
                  ? 'bg-white/85 border-zinc-200/90 text-zinc-700'
                  : 'bg-zinc-900/80 border-zinc-800 text-zinc-300'
              }`}
            >
              <StatusPingDot />
              <span>{personal.location}</span>
              <span className={isLight ? 'text-zinc-300' : 'text-zinc-600'}>·</span>
              <span className={`font-medium ${isLight ? 'text-emerald-700' : 'text-emerald-400'}`}>
                Open to opportunities
              </span>
            </motion.div>

            {/* Greeting & Interactive Headline */}
            <div className="space-y-4">
              <motion.p
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.14, ease: EASE_OUT_EXPO }}
                className={`text-lg md:text-xl font-semibold font-mono tracking-tight ${
                  isLight ? 'text-amber-700' : 'text-amber-400/95'
                }`}
              >
                {personal.heroGreeting}
              </motion.p>

              <motion.h1
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2, ease: EASE_OUT_EXPO }}
                className={`text-4xl sm:text-5xl md:text-6xl xl:text-[66px] font-bold tracking-tight font-display text-balance leading-[1.08] ${
                  isLight ? 'text-zinc-950' : 'text-white'
                }`}
              >
                I design {renderInteractiveWord('software')} that feels like it actually{' '}
                {renderInteractiveWord('understands')} the {renderInteractiveWord('person')} using it.
              </motion.h1>

              <motion.p
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.28, ease: EASE_OUT_EXPO }}
                className={`text-lg sm:text-xl max-w-2xl font-normal leading-relaxed pt-2 ${
                  isLight ? 'text-zinc-700' : 'text-zinc-300'
                }`}
              >
                Product designer with a head for Mathematics and a heart for people. I help teams turn complex ideas and cluttered workflows into calm, human-centred products.
              </motion.p>
            </div>

            {/* CTAs with tactile spring hover & press physics */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.36, ease: EASE_OUT_EXPO }}
              className="flex flex-wrap items-center gap-4 mt-8 pt-2"
            >
              <motion.a
                href="#work"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className={`px-8 py-4 rounded-xl font-semibold text-sm sm:text-[15px] transition-colors duration-150 shadow-md flex items-center gap-2.5 group cursor-pointer whitespace-nowrap ${
                  isLight
                    ? 'bg-[#1d1407] hover:bg-[#31210b] text-[#fffbf2] shadow-[#1d1407]/15'
                    : 'bg-[#fdf3de] hover:bg-[#f9e5bc] text-[#1a1105] shadow-[#fdf3de]/10'
                }`}
              >
                <span>Explore Works</span>
                <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
              </motion.a>

              <motion.button
                type="button"
                onClick={onOpenContact}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className={`px-7 py-4 rounded-xl border font-medium text-sm sm:text-[15px] transition-colors duration-150 flex items-center gap-2 cursor-pointer shadow-xs backdrop-blur-sm whitespace-nowrap ${
                  isLight
                    ? 'bg-[#fef9ee]/95 hover:bg-[#f8ebd0] border-[#e6d2ab] hover:border-[#cfa968] text-[#1d1407] hover:text-[#140d04]'
                    : 'bg-[#1c150a]/90 hover:bg-[#2b200f] border-[#453318] hover:border-[#6b4f24] text-[#fdf4e2] hover:text-[#fffaf0]'
                }`}
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Column: Hanging Full-Bleed Designer Profile Badge */}
          <div className="lg:col-span-5 xl:col-span-4 flex justify-center lg:justify-end">
            <HeroProfileBadge theme={theme} />
          </div>
        </div>
      </div>
    </section>
  );
};
