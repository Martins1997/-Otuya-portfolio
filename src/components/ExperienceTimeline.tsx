import React, { useRef, useState } from 'react';
import { Briefcase, GraduationCap, MapPin, ChevronDown, CheckCircle2 } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface ExperienceTimelineProps {
  theme?: 'dark' | 'light';
  onSelectProject?: (projectId: string) => void;
}

export const ExperienceTimeline: React.FC<ExperienceTimelineProps> = ({ 
  theme = 'light',
}) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const timelineRef = useRef<HTMLDivElement>(null);
  const isLight = theme === 'light';

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 65%'],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const toggleExpand = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  return (
    <section id="experience" className={`py-20 md:py-28 border-t transition-colors duration-200 ${
      isLight ? 'border-zinc-200/80 bg-[#fafaf9]' : 'border-zinc-800/80 bg-[#09090b]'
    }`}>
      <div className="w-full px-5 sm:px-8 md:px-12 lg:px-[90px]">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="mb-12"
        >
          <div className={`flex items-center gap-2 text-xs font-mono uppercase tracking-wider mb-2 ${
            isLight ? 'text-zinc-500' : 'text-zinc-400'
          }`}>
            <span>03</span>
            <span>/</span>
            <span>Career Journey</span>
          </div>
          <h2 className={`text-3xl sm:text-5xl font-extrabold font-display tracking-tight ${
            isLight ? 'text-zinc-950' : 'text-white'
          }`}>
            Experience & Foundations
          </h2>
        </motion.div>

        {/* Scroll-linked Vertical Timeline Rail + Accordion Items */}
        <div ref={timelineRef} className="relative pl-6 sm:pl-9 space-y-4">
          {/* Background track rail */}
          <div
            aria-hidden="true"
            className={`absolute left-[7px] sm:left-[11px] top-3 bottom-3 w-[2px] rounded-full ${
              isLight ? 'bg-zinc-200/90' : 'bg-zinc-800/90'
            }`}
          />
          {/* Scroll-driven glowing fill line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY, transformOrigin: 'top' }}
            className={`absolute left-[7px] sm:left-[11px] top-3 bottom-3 w-[2px] rounded-full ${
              isLight
                ? 'bg-gradient-to-b from-amber-600 via-amber-500 to-amber-400 shadow-[0_0_8px_rgba(217,119,6,0.35)]'
                : 'bg-gradient-to-b from-amber-400 via-amber-500 to-yellow-300 shadow-[0_0_10px_rgba(245,158,11,0.5)]'
            }`}
          />

          {PORTFOLIO_DATA.experienceTimeline.map((item, idx) => {
            const isExpanded = expandedIndex === idx;
            const isEducation = item.type === 'Education';

            return (
              <div key={idx} className="relative">
                {/* Timeline rail node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-6 sm:-left-9 top-7 w-4 h-4 sm:w-[22px] sm:h-[22px] rounded-full flex items-center justify-center border transition-all duration-300 ${
                    isExpanded
                      ? isLight
                        ? 'bg-amber-50 border-amber-500 shadow-[0_0_0_4px_rgba(245,158,11,0.14)]'
                        : 'bg-amber-950/90 border-amber-400 shadow-[0_0_0_4px_rgba(245,158,11,0.18)]'
                      : isLight
                        ? 'bg-[#fafaf9] border-zinc-300'
                        : 'bg-[#09090b] border-zinc-700'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-colors duration-300 ${
                      isExpanded
                        ? isLight
                          ? 'bg-amber-600'
                          : 'bg-amber-400'
                        : isLight
                          ? 'bg-zinc-400'
                          : 'bg-zinc-600'
                    }`}
                  />
                </span>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35, delay: idx * 0.06, ease: EASE_OUT_EXPO }}
                  className={`rounded-2xl transition-colors duration-200 border overflow-hidden ${
                    isExpanded 
                      ? isLight
                        ? 'bg-white border-zinc-300 shadow-md'
                        : 'bg-zinc-900/60 border-zinc-700/80 shadow-lg' 
                      : isLight
                        ? 'bg-white border-zinc-200 hover:border-zinc-300 shadow-2xs'
                        : 'bg-zinc-900/25 border-zinc-800/80 hover:border-zinc-700/60'
                  }`}
                >
                  {/* Header row */}
                  <button
                    type="button"
                    onClick={() => toggleExpand(idx)}
                    aria-expanded={isExpanded}
                    className={`w-full p-5 sm:p-6 text-left flex items-start sm:items-center justify-between gap-4 cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset ${
                      isLight ? 'focus-visible:ring-amber-700' : 'focus-visible:ring-amber-400'
                    }`}
                  >
                    <div className="flex items-start sm:items-center gap-4">
                      <div className={`p-2.5 rounded-xl shrink-0 border ${
                        isEducation 
                          ? isLight 
                            ? 'bg-indigo-50 text-indigo-700 border-indigo-200' 
                            : 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' 
                          : isLight 
                            ? 'bg-amber-50 text-amber-700 border-amber-200' 
                            : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      }`}>
                        {isEducation ? <GraduationCap className="w-5 h-5" /> : <Briefcase className="w-5 h-5" />}
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className={`text-base sm:text-lg font-bold font-display ${
                            isLight ? 'text-zinc-950' : 'text-white'
                          }`}>
                            {item.role}
                          </h3>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-mono ${
                            isLight 
                              ? 'bg-zinc-100 text-zinc-700 border border-zinc-200' 
                              : 'bg-zinc-800 text-zinc-300'
                          }`}>
                            {item.type}
                          </span>
                        </div>
                        <div className={`flex flex-wrap items-center gap-2 text-xs mt-1 ${
                          isLight ? 'text-zinc-500' : 'text-zinc-400'
                        }`}>
                          <span className={`font-medium ${isLight ? 'text-zinc-800' : 'text-zinc-300'}`}>
                            {item.company}
                          </span>
                          {item.location && (
                            <>
                              <span>·</span>
                              <span className="flex items-center gap-1">
                                <MapPin className="w-3 h-3 text-zinc-400" />
                                <span>{item.location}</span>
                              </span>
                            </>
                          )}
                          <span className="sm:hidden">·</span>
                          <span className="font-mono sm:hidden">{item.period}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className={`text-xs font-mono hidden sm:inline ${
                        isLight ? 'text-zinc-500' : 'text-zinc-400'
                      }`}>
                        {item.period}
                      </span>
                      <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                        className={`p-1 rounded-lg ${
                          isLight ? 'bg-zinc-100 text-zinc-600' : 'bg-zinc-800/80 text-zinc-400'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </motion.div>
                    </div>
                  </button>

                  {/* Smooth AnimatePresence Expanded details */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                        className="overflow-hidden"
                      >
                        <div className={`px-5 pb-6 sm:px-6 pt-4 border-t text-xs sm:text-sm ${
                          isLight 
                            ? 'border-zinc-100 text-zinc-700' 
                            : 'border-zinc-800/60 text-zinc-300'
                        }`}>
                          {(item.highlights || item.bullets) && (item.highlights || item.bullets)!.length > 0 && (
                            <div className="space-y-2.5 mb-5">
                              <span className={`text-[11px] font-mono uppercase tracking-wider block mb-2 ${
                                isLight ? 'text-zinc-500' : 'text-zinc-500'
                              }`}>
                                Key Responsibilities & Deliverables
                              </span>
                              {(item.highlights || item.bullets || []).map((h, i) => {
                                const colonIdx = h.indexOf(':');
                                const hasLeadIn = colonIdx > 0 && colonIdx < 42;
                                const leadIn = hasLeadIn ? h.slice(0, colonIdx + 1) : '';
                                const rest = hasLeadIn ? h.slice(colonIdx + 1) : h;

                                return (
                                  <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -6 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.24, delay: i * 0.04, ease: EASE_OUT_EXPO }}
                                    className="flex items-start gap-2.5 leading-relaxed"
                                  >
                                    <CheckCircle2 className="w-4 h-4 text-emerald-500/80 shrink-0 mt-0.5" />
                                    <span className={`text-xs sm:text-sm ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
                                      {hasLeadIn && (
                                        <strong className={`font-semibold ${isLight ? 'text-zinc-900' : 'text-zinc-100'}`}>
                                          {leadIn}
                                        </strong>
                                      )}
                                      {rest}
                                    </span>
                                  </motion.div>
                                );
                              })}
                            </div>
                          )}

                          {item.note && (
                            <p className={`text-xs italic mb-4 ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                              {item.note}
                            </p>
                          )}

                          {item.skills && item.skills.length > 0 && (
                            <div className={`flex flex-wrap items-center gap-1.5 pt-3.5 border-t ${
                              isLight ? 'border-zinc-100' : 'border-zinc-800/50'
                            }`}>
                              <span className={`text-[11px] font-mono mr-1.5 ${
                                isLight ? 'text-zinc-400' : 'text-zinc-500'
                              }`}>
                                Skills
                              </span>
                              {item.skills.map((s, i) => (
                                <motion.span
                                  key={i}
                                  whileHover={{ y: -2, scale: 1.04 }}
                                  whileTap={{ scale: 0.96 }}
                                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium border transition-colors ${
                                    isLight 
                                      ? 'bg-zinc-100/70 border-zinc-200/60 text-zinc-500 hover:border-amber-300/80 hover:text-zinc-800' 
                                      : 'bg-zinc-800/40 border-zinc-800/80 text-zinc-400 hover:border-amber-500/40 hover:text-zinc-200'
                                  }`}
                                >
                                  {s}
                                </motion.span>
                              ))}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
