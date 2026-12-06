import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { EASE_OUT_EXPO, TiltSpotlightCard } from './MotionPrimitives';

interface ProjectShowcaseProps {
  theme?: 'dark' | 'light';
  onSelectProject: (projectId: string) => void;
}

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({ 
  theme = 'light',
  onSelectProject 
}) => {
  const isLight = theme === 'light';

  // Lead project (AgricSense) + 4 editorial bento projects (PHC Connect, Citrone, Sharelet, Tema Portfolio)
  const leadProject = PORTFOLIO_DATA.projects[0];
  const otherProjects = PORTFOLIO_DATA.projects.slice(1);

  return (
    <section id="work" className={`py-20 border-t transition-colors duration-200 ${
      isLight ? 'border-zinc-200/80 bg-[#fafaf9]' : 'border-zinc-800/80 bg-[#09090b]'
    }`}>
      <div className="w-full px-5 sm:px-8 md:px-12 lg:px-[90px]">
        {/* Section Header */}
        <motion.div
          id="portfolio"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="max-w-2xl mb-12 scroll-mt-24"
        >
          <div className={`flex items-center gap-2 text-xs font-mono uppercase tracking-wider mb-2 ${
            isLight ? 'text-zinc-500' : 'text-zinc-400'
          }`}>
            <span>01</span>
            <span>/</span>
            <span>Portfolio</span>
          </div>
          <h2 className={`text-3xl sm:text-5xl font-extrabold font-display tracking-tight ${
            isLight ? 'text-zinc-950' : 'text-white'
          }`}>
            Works
          </h2>
          <p className={`text-sm sm:text-base mt-2 leading-relaxed ${
            isLight ? 'text-zinc-600' : 'text-zinc-400'
          }`}>
            Real product challenges where systems thinking, user research, and high-craft UI transformed complex operations into effortless user experiences.
          </p>
        </motion.div>

        {/* FEATURED LEAD PROJECT with subtle 3D tilt + radial mouse spotlight */}
        <TiltSpotlightCard
          theme={theme}
          tiltRangeX={2}
          tiltRangeY={2.5}
          hoverLift={-3}
          className={`group mb-16 p-6 sm:p-8 md:p-10 rounded-3xl border transition-colors duration-200 overflow-hidden ${
            isLight 
              ? 'bg-white border-zinc-200/90 shadow-sm hover:shadow-md' 
              : 'bg-zinc-900/40 border-zinc-800 hover:border-zinc-700/80'
          }`}
        >
          <div className={`flex flex-wrap items-center justify-between gap-3 text-xs font-mono mb-4 ${
            isLight ? 'text-zinc-500' : 'text-zinc-400'
          }`}>
            <div className="flex items-center gap-2">
              <span className={`px-2 py-0.5 rounded font-semibold border ${
                isLight 
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
                  : 'bg-emerald-950 text-emerald-400 border-emerald-800/60'
              }`}>
                FEATURED WORK
              </span>
              <span>{leadProject.year}</span>
              <span>·</span>
              <span>{leadProject.category}</span>
            </div>
            <span>{leadProject.timeline}</span>
          </div>

          <div className="max-w-3xl space-y-4 mb-8">
            <h3 className={`text-4xl sm:text-6xl font-black font-display tracking-tight uppercase ${
              isLight ? 'text-zinc-950' : 'text-white'
            }`}>
              {leadProject.title}
            </h3>
            <p className={`text-lg sm:text-xl font-light leading-snug ${
              isLight ? 'text-zinc-800' : 'text-zinc-200'
            }`}>
              {leadProject.tagline}
            </p>
            <p className={`text-sm leading-relaxed ${
              isLight ? 'text-zinc-600' : 'text-zinc-400'
            }`}>
              {leadProject.summary}
            </p>
            
            <div className="pt-2">
              <motion.button
                type="button"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                onClick={() => onSelectProject(leadProject.id)}
                className={`group/lead inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-sm transition-colors shadow-sm cursor-pointer whitespace-nowrap ${
                  isLight 
                    ? 'bg-[#1d1407] hover:bg-[#31210b] text-[#fffbf2] shadow-[#1d1407]/15' 
                    : 'bg-[#fdf3de] hover:bg-[#f9e5bc] text-[#1a1105] shadow-[#fdf3de]/10'
                }`}
              >
                <span>View Case Study</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/lead:translate-x-0.5" />
              </motion.button>
            </div>
          </div>

          {/* High-Resolution Preview Mockup */}
          <div
            onClick={() => onSelectProject(leadProject.id)}
            style={{ backgroundColor: leadProject.previewBg || (isLight ? '#f4f4f5' : '#18181b') }}
            className={`rounded-2xl overflow-hidden border cursor-pointer aspect-[16/10] sm:aspect-[16/9] ${
              isLight ? 'border-zinc-200/80' : 'border-zinc-800/80'
            }`}
          >
            <img
              src={leadProject.previewImage}
              alt={`${leadProject.title} — ${leadProject.tagline}`}
              className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.02] ${
                leadProject.previewFit === 'contain' ? 'object-contain p-4 sm:p-8' : 'object-cover'
              }`}
            />
          </div>
        </TiltSpotlightCard>

        {/* 2-COLUMN TEXT-FIRST EDITORIAL CARDS matching AgricSense with 3D tilt + spotlight */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {otherProjects.map((project, idx) => {
            const isCover = project.previewFit === 'cover';
            const mockupFrameClass = `mt-auto block w-full rounded-2xl overflow-hidden border aspect-[16/10] flex items-center justify-center cursor-pointer transition-colors ${
              isCover ? 'p-0' : 'p-5 sm:p-7'
            } ${
              isLight
                ? 'bg-zinc-100/80 border-zinc-200/80 group-hover:border-zinc-300'
                : 'bg-gradient-to-b from-[#14161f] via-[#101218] to-[#0b0c10] border-zinc-800/80 group-hover:border-zinc-700/80'
            }`;

            const darkMockupStyle =
              !isLight && project.previewDarkBg
                ? {
                    background: project.previewDarkBg,
                    borderColor: project.previewDarkBorder,
                  }
                : undefined;

            const mockupImg = (
              <img
                src={project.previewImage}
                alt={`${project.title} — ${project.tagline}`}
                loading="lazy"
                className={
                  isCover
                    ? 'w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]'
                    : 'w-full h-full object-contain rounded-lg drop-shadow-md transition-transform duration-500 ease-out group-hover:scale-[1.03]'
                }
              />
            );

            return (
              <TiltSpotlightCard
                key={project.id}
                theme={theme}
                delay={idx * 0.06}
                tiltRangeX={4.5}
                tiltRangeY={5.5}
                hoverLift={-4}
                className={`group flex flex-col rounded-3xl border transition-colors duration-200 p-6 sm:p-8 overflow-hidden ${
                  isLight 
                    ? 'bg-white border-zinc-200/90 shadow-sm hover:shadow-md' 
                    : 'bg-zinc-900/35 border-zinc-800 hover:border-zinc-700/80'
                }`}
              >
                {/* 1. Top Metadata Row: Category badge + year on left, duration on right */}
                <div
                  className={`flex flex-wrap items-center justify-between gap-2 text-xs font-mono mb-4 ${
                    isLight ? 'text-zinc-500' : 'text-zinc-400'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded font-semibold text-[11px] border ${
                        isLight
                          ? 'bg-amber-50/90 text-amber-800 border-amber-200/80'
                          : 'bg-amber-500/10 text-amber-400/90 border-amber-500/20'
                      }`}
                    >
                      {project.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.year}</span>
                  </div>
                  <span>{project.timeline}</span>
                </div>

                {/* 2. Bold Project Title + 3. Concise 2-Line Summary + 4. CTA Button */}
                <div className="space-y-3 mb-7">
                  <h3
                    className={`text-2xl sm:text-3xl font-extrabold font-display tracking-tight transition-colors ${
                      isLight 
                        ? 'text-zinc-950 group-hover:text-amber-700' 
                        : 'text-white group-hover:text-amber-400'
                    }`}
                  >
                    {project.title}
                  </h3>

                  <p
                    className={`text-sm leading-relaxed line-clamp-2 ${
                      isLight ? 'text-zinc-600' : 'text-zinc-400'
                    }`}
                  >
                    {project.summary}
                  </p>

                  <div className="pt-2">
                    {project.liveSiteUrl ? (
                      <motion.a
                        href={project.liveSiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -2, scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                        aria-label={`${project.ctaLabel || 'Visit Live Site'} (opens in new tab)`}
                        className={`group/ext inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                          isLight 
                            ? 'bg-[#fef9ee] hover:bg-[#1d1407] text-[#1d1407] hover:text-[#fffbf2] border-[#e6d2ab] hover:border-[#1d1407]' 
                            : 'bg-[#1c150a]/95 hover:bg-[#fdf3de] text-[#fdf4e2] hover:text-[#1a1105] border-[#453318] hover:border-[#fdf3de]'
                        }`}
                      >
                        <span>{project.ctaLabel || 'Visit Live Site'}</span>
                        <span
                          aria-hidden="true"
                          className="inline-block text-[14px] leading-none transition-transform duration-200 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5"
                        >
                          ↗
                        </span>
                      </motion.a>
                    ) : (
                      <motion.button
                        type="button"
                        whileHover={{ y: -2, scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                        onClick={() => onSelectProject(project.id)}
                        className={`group/btn inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer shadow-xs whitespace-nowrap ${
                          isLight 
                            ? 'bg-[#1d1407] hover:bg-[#31210b] text-[#fffbf2] shadow-[#1d1407]/15' 
                            : 'bg-[#fdf3de] hover:bg-[#f9e5bc] text-[#1a1105] shadow-[#fdf3de]/10'
                        }`}
                      >
                        <span>{project.ctaLabel || 'View Case Study'}</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                      </motion.button>
                    )}
                  </div>
                </div>

                {/* 5. Bottom-Aligned 16:10 Padded Preview Mockup */}
                {project.liveSiteUrl ? (
                  <a
                    href={project.liveSiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={darkMockupStyle}
                    className={mockupFrameClass}
                  >
                    {mockupImg}
                  </a>
                ) : (
                  <div
                    onClick={() => onSelectProject(project.id)}
                    style={darkMockupStyle}
                    className={mockupFrameClass}
                  >
                    {mockupImg}
                  </div>
                )}
              </TiltSpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
