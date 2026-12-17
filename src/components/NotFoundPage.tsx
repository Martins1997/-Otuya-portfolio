import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface NotFoundPageProps {
  theme?: 'dark' | 'light';
  pathname: string;
  onGoHome: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  theme = 'light',
  pathname,
  onGoHome,
}) => {
  const isLight = theme === 'light';

  return (
    <section
      className={`relative min-h-[calc(100svh-148px)] flex items-center justify-center px-5 sm:px-8 md:px-12 lg:px-[90px] py-20 overflow-hidden transition-colors duration-200 ${
        isLight
          ? 'bg-[#fafaf9] text-zinc-900 bg-grid-pattern-light'
          : 'bg-[#09090b] text-zinc-100 bg-grid-pattern'
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
        className={`relative z-10 w-full max-w-xl rounded-3xl border p-8 sm:p-12 text-center space-y-6 ${
          isLight
            ? 'bg-white/95 border-zinc-200/90 shadow-sm'
            : 'bg-zinc-900/60 border-zinc-800/90 shadow-2xl'
        }`}
      >
        <div
          className={`inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] ${
            isLight ? 'text-amber-700' : 'text-amber-400'
          }`}
        >
          <span>404</span>
          <span aria-hidden="true">/</span>
          <span>Page Not Found</span>
        </div>

        <h1
          className={`text-4xl sm:text-5xl font-extrabold font-display tracking-tight leading-[1.08] ${
            isLight ? 'text-zinc-950' : 'text-white'
          }`}
        >
          This page drifted off the grid.
        </h1>

        <p
          className={`text-sm sm:text-base leading-relaxed ${
            isLight ? 'text-zinc-600' : 'text-zinc-400'
          }`}
        >
          We couldn’t find{' '}
          <code
            className={`px-2 py-0.5 rounded-md font-mono text-xs border ${
              isLight
                ? 'bg-zinc-100 border-zinc-200 text-zinc-800'
                : 'bg-zinc-950 border-zinc-800 text-zinc-200'
            }`}
          >
            {pathname}
          </code>
          . Head back to the homepage to explore case studies, playground explorations, and experience.
        </p>

        <div className="pt-2 flex justify-center">
          <motion.a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onGoHome();
            }}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3.5 rounded-xl text-sm font-semibold transition-colors shadow-sm cursor-pointer whitespace-nowrap ${
              isLight
                ? 'bg-[#1d1407] hover:bg-[#31210b] text-[#fffbf2] shadow-[#1d1407]/15'
                : 'bg-[#fdf3de] hover:bg-[#f9e5bc] text-[#1a1105] shadow-[#fdf3de]/10'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
};
