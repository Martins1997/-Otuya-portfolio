import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface FooterProps {
  theme?: 'dark' | 'light';
  onOpenContact?: () => void;
  onGoHome?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ theme = 'light', onGoHome }) => {
  const isLight = theme === 'light';

  const scrollToTop = () => {
    if (onGoHome) {
      onGoHome();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="site-footer"
      className={`w-full border-t py-6 sm:py-8 px-5 sm:px-8 md:px-12 lg:px-[90px] transition-colors duration-200 ${
        isLight
          ? 'bg-[#fafaf9] border-zinc-200/80 text-zinc-500'
          : 'bg-[#08080a] border-zinc-800/80 text-zinc-400'
      }`}
    >
      <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 text-xs font-mono">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={scrollToTop}
            className={`min-h-[44px] px-1 py-2 font-semibold transition-colors cursor-pointer ${
              isLight
                ? 'text-zinc-900 hover:text-amber-600'
                : 'text-zinc-200 hover:text-amber-400'
            }`}
          >
            {PORTFOLIO_DATA.personal.fullName}
          </button>
          <span className={isLight ? 'text-zinc-300' : 'text-zinc-700'}>·</span>
          <span>© {new Date().getFullYear()}</span>
        </div>

        <span>{PORTFOLIO_DATA.personal.location}</span>

        <button
          type="button"
          onClick={scrollToTop}
          className={`inline-flex items-center justify-center gap-1 min-h-[44px] px-2 py-2 transition-colors cursor-pointer ${
            isLight ? 'hover:text-zinc-950' : 'hover:text-white'
          }`}
        >
          <span>Back to top</span>
          <span aria-hidden="true">↑</span>
        </button>
      </div>
    </footer>
  );
};
