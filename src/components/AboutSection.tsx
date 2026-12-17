import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { EASE_OUT_EXPO, TiltSpotlightCard } from './MotionPrimitives';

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

  return (
    <section id="about" className={`py-20 md:py-28 border-t transition-colors duration-200 ${
      isLight ? 'border-zinc-200/80 bg-[#f5f5f4]' : 'border-zinc-800/80 bg-[#0c0d12]'
    }`}>
      <div className="w-full px-5 sm:px-8 md:px-12 lg:px-[90px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Interactive 3D Tilt + Spotlight Designer Profile Badge */}
          <TiltSpotlightCard
            theme={theme}
            tiltRangeX={4.5}
            tiltRangeY={5.5}
            hoverLift={-3}
            className={`group md:col-span-5 w-full max-w-[440px] mx-auto md:mx-0 rounded-3xl border overflow-hidden ${
              isLight
                ? 'bg-[#0b0d0e] border-zinc-200/90 shadow-lg shadow-zinc-900/10'
                : 'bg-[#0b0d0e] border-zinc-800/90 shadow-2xl shadow-black/50'
            }`}
          >
            <img
              src="/assets/aistudio/image_be40ecbe.png"
              alt="Otuya Martins — Product Designer Profile Badge"
              loading="lazy"
              className="w-full h-auto block object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
            />
          </TiltSpotlightCard>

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
              <span>Personal Narrative</span>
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
