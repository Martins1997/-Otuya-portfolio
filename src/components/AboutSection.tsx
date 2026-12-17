import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface AboutSectionProps {
  theme?: 'dark' | 'light';
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ 
  theme = 'light',
  onOpenResume,
}) => {
  const isLight = theme === 'light';
  const shouldReduceMotion = useReducedMotion();

  const [hovered, setHovered] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  // Mirror Hero Designer Profile card 3D tilt + gentle sway physics
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), {
    stiffness: 200,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), {
    stiffness: 200,
    damping: 20,
  });
  const swayRotate = useSpring(useTransform(mx, [-0.5, 0.5], [2.4, -2.4]), {
    stiffness: 120,
    damping: 14,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const xPct = (e.clientX - rect.left) / rect.width;
    const yPct = (e.clientY - rect.top) / rect.height;
    mx.set(xPct - 0.5);
    my.set(yPct - 0.5);
  };

  const handleMouseEnter = () => setHovered(true);

  const handleMouseLeave = () => {
    setHovered(false);
    mx.set(0);
    my.set(0);
  };

  return (
    <section id="about" className={`py-20 md:py-28 border-t overflow-x-clip transition-colors duration-200 ${
      isLight ? 'border-zinc-200/80 bg-[#f5f5f4]' : 'border-zinc-800/80 bg-[#0c0d12]'
    }`}>
      <div className="w-full px-5 sm:px-8 md:px-12 lg:px-[90px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: High-Resolution Portrait Mirroring Hero Motion & Framing */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="md:col-span-5 flex justify-center md:justify-start"
          >
            <motion.div
              style={{
                transformOrigin: 'top center',
                rotate: shouldReduceMotion ? 0 : swayRotate,
              }}
              className="w-full max-w-[320px] md:max-w-[360px]"
            >
              <motion.div
                onMouseMove={handleMouseMove}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                animate={
                  shouldReduceMotion
                    ? undefined
                    : {
                        y: hovered ? -3 : 0,
                      }
                }
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                style={
                  shouldReduceMotion
                    ? undefined
                    : {
                        rotateX,
                        rotateY,
                        transformPerspective: 950,
                      }
                }
                tabIndex={0}
                className={`group relative w-full aspect-[4/5] rounded-[28px] border overflow-hidden transition-shadow duration-300 select-none ${
                  isLight
                    ? 'bg-zinc-100 border-zinc-900/12 shadow-[0_24px_56px_-16px_rgba(24,24,27,0.16),0_0_0_1px_rgba(16,185,129,0.14)]'
                    : 'bg-zinc-900 border-emerald-400/30 shadow-[0_32px_72px_-12px_rgba(0,0,0,0.85),0_0_40px_-10px_rgba(52,211,153,0.22)]'
                }`}
              >
                <img
                  src="/assets/aistudio/image_ea10104c.png"
                  alt="Otuya Martins — Product Designer"
                  loading="lazy"
                  className="w-full h-full block object-cover object-top grayscale group-hover:grayscale-0 group-focus-within:grayscale-0 group-active:grayscale-0 transition-[filter] duration-500 ease-out"
                />

                {/* Matching Subtle Inset Edge Rim Accent (Zero Haze Over Portrait) */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-inset ${
                    isLight ? 'ring-black/5' : 'ring-white/15'
                  }`}
                  style={{
                    boxShadow: isLight
                      ? 'inset 0 1px 0 rgba(255, 255, 255, 0.7)'
                      : 'inset 0 1px 0 rgba(110, 231, 183, 0.35), inset -1px 0 18px rgba(52, 211, 153, 0.14)',
                  }}
                />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Column: Narrative */}
          <motion.div
            id="personal-narrative"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="md:col-span-7 space-y-6 scroll-mt-24"
          >
            <div className={`flex items-center gap-2 text-xs font-mono uppercase tracking-wider ${
              isLight ? 'text-zinc-500' : 'text-zinc-400'
            }`}>
              <span>04</span>
              <span>/</span>
              <span>About</span>
            </div>

            <h2 className={`text-3xl sm:text-4xl font-extrabold font-display tracking-tight leading-tight ${
              isLight ? 'text-zinc-950' : 'text-white'
            }`}>
              Bridging the gap between mathematical rigor and human-centered design.
            </h2>

            <div className={`space-y-4 text-sm sm:text-base leading-relaxed font-light ${
              isLight ? 'text-zinc-600' : 'text-zinc-300'
            }`}>
              <p>
                My journey into product design started with a foundational curiosity about how complex structures function. While studying Mathematics at Lagos State University, I spent hours deconstructing formal proofs and combinatorial networks. That mindset stayed with me when I transitioned into digital product design in 2022.
              </p>
              <p>
                With 2 years of experience in product design, I’ve collaborated with founding teams, product managers, and developers across Lagos and international timezones. I don’t believe in designing screens in isolation; I believe in understanding the business model, shadowing the people doing the work, and designing software that makes their day demonstrably easier.
              </p>
              <p>
                When engineers receive a Figma file from me, they don't find detached artboards with missing edge cases. They find tokenized variables, responsive auto-layout structures, clear interaction states (hover, focus, empty, error), and zero guesswork.
              </p>
            </div>

            {/* Links & Contact */}
            <div
              className={`pt-4 border-t flex flex-wrap items-center gap-x-6 gap-y-2 ${
                isLight ? 'border-zinc-200/80' : 'border-zinc-800/80'
              }`}
            >
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                onClick={onOpenResume}
                className={`group inline-flex items-center gap-1.5 min-h-[44px] px-1 py-2 text-base sm:text-lg font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  isLight
                    ? 'text-zinc-600 hover:text-zinc-950'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <span>View Resume</span>
                <ArrowUpRight className="w-4 h-4 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              </motion.button>

              <motion.a
                href={PORTFOLIO_DATA.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className={`group inline-flex items-center gap-1.5 min-h-[44px] px-1 py-2 text-base sm:text-lg font-medium transition-colors whitespace-nowrap ${
                  isLight
                    ? 'text-zinc-600 hover:text-zinc-950'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-4 h-4 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              </motion.a>

              <motion.a
                href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                whileHover={{ y: -2 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className={`group inline-flex items-center gap-1.5 min-h-[44px] px-1 py-2 text-base sm:text-lg font-medium transition-colors whitespace-nowrap ${
                  isLight
                    ? 'text-zinc-600 hover:text-zinc-950'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <span>Email</span>
                <ArrowUpRight className="w-4 h-4 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
