import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Layers,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PORTFOLIO_DATA, PlaygroundItem, PlaygroundScreen } from '../data/portfolioData';
import { EASE_OUT_EXPO, TiltSpotlightCard } from './MotionPrimitives';

interface PlaygroundSectionProps {
  theme?: 'dark' | 'light';
  onSelectPlaygroundItem: (itemId: string) => void;
}

interface AndroidMockupFrameProps {
  screen: PlaygroundScreen;
  variant?: 'default' | 'compact' | 'thumbnail';
  loading?: 'eager' | 'lazy';
}

const AndroidMockupFrame: React.FC<AndroidMockupFrameProps> = ({
  screen,
  variant = 'default',
  loading = 'eager',
}) => {
  const outerClass =
    variant === 'thumbnail'
      ? 'h-full aspect-[9/19.5] shrink-0 p-[5px] rounded-[18px] bg-[#18181B] ring-1 ring-white/15 shadow-2xl select-none'
      : variant === 'compact'
        ? 'w-full aspect-[9/19.5] p-[5px] sm:p-[6px] rounded-[22px] sm:rounded-[24px] bg-[#18181B] ring-1 ring-white/15 shadow-2xl select-none'
        : 'w-[220px] sm:w-[240px] aspect-[9/19.5] shrink-0 p-[6px] rounded-[28px] bg-[#18181B] ring-1 ring-white/15 shadow-2xl select-none';

  const screenClass =
    variant === 'thumbnail'
      ? 'relative w-full h-full rounded-[13px] overflow-hidden bg-zinc-950'
      : variant === 'compact'
        ? 'relative w-full h-full rounded-[17px] sm:rounded-[18px] overflow-hidden bg-zinc-950'
        : 'relative w-full h-full rounded-[22px] overflow-hidden bg-zinc-950';

  const cameraClass =
    variant === 'thumbnail'
      ? 'pointer-events-none absolute top-1.5 left-1/2 -translate-x-1/2 z-10 w-1.5 h-1.5 rounded-full bg-[#18181B]'
      : variant === 'compact'
        ? 'pointer-events-none absolute top-1.5 left-1/2 -translate-x-1/2 z-10 w-2 h-2 rounded-full bg-[#18181B]'
        : 'pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 z-10 w-2.5 h-2.5 rounded-full bg-[#18181B]';

  return (
    <div className={outerClass}>
      <div className={screenClass}>
        <div aria-hidden="true" className={cameraClass} />
        <img
          src={screen.src}
          alt={screen.alt}
          loading={loading}
          draggable={false}
          className={`w-full h-full block ${
            screen.fit === 'fill'
              ? 'object-fill'
              : 'object-cover object-center'
          }`}
        />
      </div>
    </div>
  );
};

export const PlaygroundSection: React.FC<PlaygroundSectionProps> = ({
  theme = 'light',
  onSelectPlaygroundItem,
}) => {
  const isLight = theme === 'light';
  const items = PORTFOLIO_DATA.playgroundItems || [];

  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.category)));
    return ['All', ...unique];
  }, [items]);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return items;
    return items.filter((item) => item.category === activeCategory);
  }, [items, activeCategory]);

  const openLightboxFor = (item: PlaygroundItem) => {
    if (!item.image) return;
    onSelectPlaygroundItem(item.id);
  };

  const gridColsClass =
    filteredItems.length === 1
      ? 'grid-cols-1 max-w-2xl'
      : filteredItems.length === 2 || filteredItems.length === 4
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3';

  return (
    <section
      id="playground"
      className={`py-20 md:py-28 border-t transition-colors duration-200 scroll-mt-20 ${
        isLight
          ? 'border-zinc-200/80 bg-[#f5f5f4]'
          : 'border-zinc-800/80 bg-[#0b0c10]'
      }`}
    >
      <div className="w-full px-5 sm:px-8 md:px-12 lg:px-[90px]">
        {/* Section Header + Filter Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <div
              className={`flex items-center gap-2 text-xs font-mono uppercase tracking-wider mb-2 ${
                isLight ? 'text-zinc-500' : 'text-zinc-400'
              }`}
            >
              <span>02</span>
              <span>/</span>
              <span>Explorations</span>
            </div>
            <h2
              className={`text-3xl sm:text-5xl font-extrabold font-display tracking-tight ${
                isLight ? 'text-zinc-950' : 'text-white'
              }`}
            >
              Playground
            </h2>
            <p
              className={`text-sm sm:text-base mt-2 leading-relaxed ${
                isLight ? 'text-zinc-600' : 'text-zinc-400'
              }`}
            >
              Visual experiments, UI concepts, interface explorations, and standalone design pieces built outside full case studies.
            </p>
          </div>

          {/* Interactive Category Filter Buttons */}
          {categories.length > 2 && (
            <div
              role="tablist"
              aria-label="Filter playground projects"
              className="flex flex-wrap items-center gap-2"
            >
              {categories.map((cat) => {
                const isSelected = activeCategory === cat;
                return (
                  <motion.button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    whileHover={{ y: -1.5 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                    onClick={() => setActiveCategory(cat)}
                    className={`min-h-[44px] min-w-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? isLight
                          ? 'bg-[#1d1407] text-[#fffbf2] border-[#1d1407] shadow-xs'
                          : 'bg-[#fdf3de] text-[#1a1105] border-[#fdf3de] shadow-xs'
                        : isLight
                          ? 'bg-[#fef9ee] hover:bg-[#f8ebd0] text-[#1d1407] border-[#e6d2ab] hover:border-[#cfa968]'
                          : 'bg-[#1c150a] hover:bg-[#2b200f] text-[#fdf4e2] border-[#453318] hover:border-[#6b4f24]'
                    }`}
                  >
                    {cat}
                  </motion.button>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Visual Showcase Grid (No Case Studies — Pure Craft & Lightbox Preview) */}
        <div className={`grid ${gridColsClass} gap-7`}>
          {filteredItems.map((item, idx) => {
            const hasImage = Boolean(item.image);
            const cardSrc = item.previewImage || item.image;
            const shotNumber = String(idx + 1).padStart(2, '0');

            return (
              <TiltSpotlightCard
                key={item.id}
                theme={theme}
                delay={idx * 0.05}
                tiltRangeX={4}
                tiltRangeY={5}
                hoverLift={-4}
                className={`group flex flex-col rounded-3xl border overflow-hidden transition-colors duration-200 ${
                  hasImage ? 'cursor-pointer' : 'cursor-default'
                } ${
                  isLight
                    ? 'bg-white border-zinc-200/90 shadow-sm hover:shadow-md'
                    : 'bg-zinc-900/40 border-zinc-800 hover:border-zinc-700/80'
                }`}
              >
                <div
                  role={hasImage ? 'button' : undefined}
                  tabIndex={hasImage ? 0 : undefined}
                  aria-label={hasImage ? `Inspect ${item.title}` : undefined}
                  onClick={() => openLightboxFor(item)}
                  onKeyDown={(e) => {
                    if (hasImage && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      openLightboxFor(item);
                    }
                  }}
                  className={`flex flex-col flex-1 rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset ${
                    isLight ? 'focus-visible:ring-amber-700' : 'focus-visible:ring-amber-400'
                  }`}
                >
                  {/* Media Frame */}
                  <div
                    style={
                      item.accentBg ? { background: item.accentBg } : undefined
                    }
                    className={`relative w-full aspect-[16/10] overflow-hidden border-b ${
                      isLight
                        ? 'bg-[#f8f6f2] border-zinc-200/80'
                        : 'bg-[#111216] border-zinc-800/80'
                    }`}
                  >
                    {item.screens && item.screens.length > 0 ? (
                      <>
                        <div className="w-full h-full flex items-center justify-center gap-3 sm:gap-4 p-4 sm:p-6 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                          {(item.previewScreenIndices && item.previewScreenIndices.length > 0
                            ? item.previewScreenIndices
                                .map((idx) => item.screens?.[idx])
                                .filter((s): s is PlaygroundScreen => Boolean(s))
                            : item.screens.slice(0, 3)
                          ).map((screen) => (
                            <AndroidMockupFrame
                              key={screen.src}
                              screen={screen}
                              variant="thumbnail"
                              loading="lazy"
                            />
                          ))}
                        </div>
                        <div
                          aria-hidden="true"
                          className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
                        >
                          {item.screenCountLabel ? (
                            <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium bg-zinc-950/80 text-zinc-100 backdrop-blur-md border border-white/10">
                              {item.screenCountLabel}
                            </span>
                          ) : (
                            <span />
                          )}
                          <span
                            className={`p-2 rounded-xl border backdrop-blur-md shadow-sm ${
                              isLight
                                ? 'bg-[#fef9ee]/95 border-[#e6d2ab] text-[#1d1407]'
                                : 'bg-[#1c150a]/90 border-[#453318] text-[#fdf4e2]'
                            }`}
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </>
                    ) : hasImage && cardSrc ? (
                      <>
                        <img
                          src={cardSrc}
                          alt={`${item.title} — ${item.category}`}
                          loading="lazy"
                          className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                            item.imageFit === 'contain'
                              ? 'object-contain p-4 sm:p-6'
                              : item.imagePosition === 'top'
                                ? 'object-cover object-top'
                                : 'object-cover object-center'
                          }`}
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none"
                        >
                          {item.screenCountLabel ? (
                            <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium bg-zinc-950/80 text-zinc-100 backdrop-blur-md border border-white/10">
                              {item.screenCountLabel}
                            </span>
                          ) : (
                            <span />
                          )}
                          <span
                            className={`p-2 rounded-xl border backdrop-blur-md shadow-sm ${
                              isLight
                                ? 'bg-[#fef9ee]/95 border-[#e6d2ab] text-[#1d1407]'
                                : 'bg-[#1c150a]/90 border-[#453318] text-[#fdf4e2]'
                            }`}
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </>
                    ) : (
                      <div
                        className={`w-full h-full flex flex-col items-center justify-center p-6 text-center relative ${
                          isLight ? 'bg-grid-pattern-light' : 'bg-grid-pattern'
                        }`}
                      >
                        <div
                          className={`w-12 h-12 rounded-2xl border flex items-center justify-center mb-3 ${
                            isLight
                              ? 'bg-[#fef9ee] border-[#e6d2ab] text-amber-700'
                              : 'bg-[#1c150a] border-[#453318] text-amber-400'
                          }`}
                        >
                          <Layers className="w-5 h-5" />
                        </div>
                        <span
                          className={`font-mono text-[11px] uppercase tracking-[0.16em] font-semibold ${
                            isLight ? 'text-zinc-500' : 'text-zinc-400'
                          }`}
                        >
                          Shot {shotNumber} · Ready for Artwork
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Compact Caption & Metadata Footer */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div
                        className={`flex items-center justify-between gap-2 text-xs font-mono mb-2.5 ${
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
                            {item.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{item.year}</span>
                        </div>

                        {item.liveUrl ? (
                          <a
                            href={item.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`Open ${item.title} live preview`}
                            className={`inline-flex items-center gap-1 text-xs font-medium transition-colors ${
                              isLight
                                ? 'text-zinc-600 hover:text-amber-700'
                                : 'text-zinc-400 hover:text-amber-400'
                            }`}
                          >
                            <span>Preview</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          item.screenCountLabel && (
                            <span
                              className={`text-[11px] font-mono ${
                                isLight ? 'text-zinc-400' : 'text-zinc-500'
                              }`}
                            >
                              {item.screenCountLabel}
                            </span>
                          )
                        )}
                      </div>

                      <h3
                        className={`text-lg sm:text-xl font-bold font-display tracking-tight transition-colors ${
                          isLight
                            ? 'text-zinc-950 group-hover:text-amber-700'
                            : 'text-white group-hover:text-amber-400'
                        }`}
                      >
                        {item.title}
                      </h3>

                      <p
                        className={`text-xs sm:text-sm leading-relaxed mt-2 ${
                          isLight ? 'text-zinc-600' : 'text-zinc-400'
                        }`}
                      >
                        {item.summary}
                      </p>
                    </div>
                  </div>
                </div>
              </TiltSpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};

interface PlaygroundLightboxProps {
  theme?: 'dark' | 'light';
  activeItemId: string | null;
  onSelectItem: (itemId: string) => void;
  onClose: () => void;
  onGoHome: () => void;
}

export const PlaygroundLightbox: React.FC<PlaygroundLightboxProps> = ({
  theme = 'light',
  activeItemId,
  onSelectItem,
  onClose,
  onGoHome,
}) => {
  const isLight = theme === 'light';
  const [fitOverview, setFitOverview] = useState<boolean>(false);
  const lightboxScrollRef = useRef<HTMLDivElement>(null);
  const phoneRefs = useRef<(HTMLDivElement | null)[]>([]);

  const inspectableItems = useMemo(
    () => (PORTFOLIO_DATA.playgroundItems || []).filter((item) => Boolean(item.image)),
    []
  );

  const activeIndex = useMemo(() => {
    if (!activeItemId) return -1;
    return inspectableItems.findIndex((item) => item.id === activeItemId);
  }, [activeItemId, inspectableItems]);

  const activeItem: PlaygroundItem | null =
    activeIndex !== -1 ? inspectableItems[activeIndex] : null;

  useEffect(() => {
    if (!activeItem) return;
    setFitOverview(false);
    if (lightboxScrollRef.current) {
      lightboxScrollRef.current.scrollTo({ top: 0, left: 0 });
    }
  }, [activeItem?.id]);

  useEffect(() => {
    if (!activeItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight' && inspectableItems.length > 1) {
        const nextIdx = (activeIndex + 1) % inspectableItems.length;
        onSelectItem(inspectableItems[nextIdx].id);
      } else if (e.key === 'ArrowLeft' && inspectableItems.length > 1) {
        const prevIdx =
          (activeIndex - 1 + inspectableItems.length) % inspectableItems.length;
        onSelectItem(inspectableItems[prevIdx].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeItem, activeIndex, inspectableItems, onClose, onSelectItem]);

  return (
    <AnimatePresence>
      {activeItem && activeItem.image && (
        <motion.div
          key="playground-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-zinc-950/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 md:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-6xl h-[92vh] rounded-3xl border overflow-hidden flex flex-col shadow-2xl ${
              isLight
                ? 'bg-[#fafaf9] border-zinc-200 text-zinc-900'
                : 'bg-[#0e0f13] border-zinc-800 text-zinc-100'
            }`}
          >
            {/* Modal Header: Brand Home Shortcut + Title + Visible High-Contrast Close Button */}
            <div
              className={`px-4 sm:px-6 py-3.5 sm:py-4 border-b flex items-center justify-between gap-3 shrink-0 ${
                isLight ? 'border-zinc-200/90 bg-[#fafaf9]' : 'border-zinc-800 bg-[#0e0f13]'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={onGoHome}
                  aria-label="Return to homepage"
                  className={`hidden sm:inline-block text-sm font-bold tracking-tight font-display whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isLight
                      ? 'text-zinc-950 hover:text-amber-600'
                      : 'text-white hover:text-amber-400'
                  }`}
                >
                  {PORTFOLIO_DATA.personal.fullName}
                </button>
                <span
                  aria-hidden="true"
                  className={`hidden sm:inline-block h-5 w-px shrink-0 ${
                    isLight ? 'bg-zinc-300' : 'bg-zinc-700'
                  }`}
                />
                <div className="min-w-0">
                  <div
                    className={`flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-mono mb-0.5 ${
                      isLight ? 'text-zinc-500' : 'text-zinc-400'
                    }`}
                  >
                    <span>{activeItem.category}</span>
                    <span>·</span>
                    <span>{activeItem.year}</span>
                    {activeItem.screenCountLabel && (
                      <>
                        <span className="hidden sm:inline">·</span>
                        <span className="hidden sm:inline">
                          {activeItem.screenCountLabel}
                        </span>
                      </>
                    )}
                    {inspectableItems.length > 1 && (
                      <>
                        <span>·</span>
                        <span className="tabular-nums">
                          0{activeIndex + 1} / 0{inspectableItems.length}
                        </span>
                      </>
                    )}
                  </div>
                  <h3 className="text-sm sm:text-lg font-bold font-display truncate">
                    {activeItem.title}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {activeItem.lightboxMode === 'pan-x' && (
                  <button
                    type="button"
                    onClick={() => setFitOverview((prev) => !prev)}
                    className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3.5 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      isLight
                        ? 'bg-[#fef9ee] hover:bg-[#f8ebd0] border-[#e6d2ab] text-[#1d1407]'
                        : 'bg-[#1c150a] hover:bg-[#2b200f] border-[#453318] text-[#fdf4e2]'
                    }`}
                  >
                    {fitOverview ? (
                      <>
                        <Maximize2 className="w-4 h-4" />
                        <span className="hidden sm:inline">Zoom Screens</span>
                      </>
                    ) : (
                      <>
                        <Minimize2 className="w-4 h-4" />
                        <span className="hidden sm:inline">Fit All</span>
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer shrink-0 shadow-sm whitespace-nowrap ${
                    isLight
                      ? 'bg-[#1d1407] hover:bg-[#31210b] text-[#fffbf2]'
                      : 'bg-[#fdf3de] hover:bg-[#f9e5bc] text-[#1a1105]'
                  }`}
                >
                  <X className="w-4 h-4" />
                  <span>Close</span>
                </button>
              </div>
            </div>

            {/* Lightbox Full-Resolution Interactive Canvas */}
            <div
              ref={lightboxScrollRef}
              style={
                activeItem.accentBg
                  ? { background: activeItem.accentBg }
                  : undefined
              }
              className={`flex-1 ${
                !activeItem.accentBg
                  ? isLight
                    ? 'bg-zinc-100/90'
                    : 'bg-[#09090b]'
                  : ''
              } ${
                activeItem.screens && activeItem.screens.length > 0
                  ? fitOverview
                    ? 'overflow-y-auto overflow-x-hidden p-5 sm:p-8 flex flex-col'
                    : 'overflow-x-auto overflow-y-auto snap-x snap-mandatory scroll-smooth flex flex-col'
                  : activeItem.lightboxMode === 'scroll-y'
                    ? 'overflow-auto p-4 sm:p-6 flex justify-center items-start'
                    : activeItem.lightboxMode === 'pan-x' && !fitOverview
                      ? 'overflow-auto p-4 sm:p-6 flex items-center justify-start'
                      : 'overflow-auto p-4 sm:p-6 flex items-center justify-center'
              }`}
            >
              {activeItem.screens && activeItem.screens.length > 0 ? (
                fitOverview ? (
                  <div className="my-auto w-full max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6 py-2">
                    {activeItem.screens.map((screen, idx) => (
                      <button
                        key={screen.src}
                        type="button"
                        onClick={() => {
                          setFitOverview(false);
                          requestAnimationFrame(() => {
                            phoneRefs.current[idx]?.scrollIntoView({
                              behavior: 'smooth',
                              inline: 'center',
                              block: 'nearest',
                            });
                          });
                        }}
                        aria-label={`Inspect ${screen.alt}`}
                        className="group/phone text-left rounded-[22px] sm:rounded-[24px] transition-transform duration-200 hover:-translate-y-1 cursor-pointer"
                      >
                        <AndroidMockupFrame screen={screen} variant="compact" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="my-auto flex flex-nowrap items-center gap-6 w-max py-8 sm:py-10 px-[max(24px,calc(50%-110px))] sm:px-8 md:px-10">
                    {activeItem.screens.map((screen, idx) => (
                      <div
                        key={screen.src}
                        ref={(el) => {
                          phoneRefs.current[idx] = el;
                        }}
                        className="shrink-0 snap-center"
                      >
                        <AndroidMockupFrame screen={screen} />
                      </div>
                    ))}
                  </div>
                )
              ) : activeItem.lightboxMode === 'scroll-y' ? (
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="w-full max-w-4xl h-auto rounded-2xl shadow-2xl"
                />
              ) : activeItem.lightboxMode === 'pan-x' && !fitOverview ? (
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="h-[60vh] sm:h-[66vh] w-auto max-w-none rounded-2xl shadow-2xl shrink-0"
                />
              ) : (
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="max-w-full max-h-full w-auto h-auto object-contain rounded-2xl shadow-2xl"
                />
              )}
            </div>

            {/* Lightbox Footer & Prev/Next Controls */}
            <div
              className={`px-4 sm:px-6 py-3.5 sm:py-4 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 shrink-0 ${
                isLight ? 'border-zinc-200/90 bg-[#fafaf9]' : 'border-zinc-800 bg-[#0e0f13]'
              }`}
            >
              <div className="min-w-0">
                <p
                  className={`text-xs sm:text-sm leading-relaxed ${
                    isLight ? 'text-zinc-600' : 'text-zinc-400'
                  }`}
                >
                  {activeItem.summary}
                </p>
                {activeItem.lightboxMode === 'pan-x' && !fitOverview && (
                  <p
                    className={`text-[11px] font-mono mt-1 ${
                      isLight ? 'text-zinc-400' : 'text-zinc-500'
                    }`}
                  >
                    Scroll horizontally to inspect every screen · Press Esc or click outside to close
                  </p>
                )}
                {activeItem.lightboxMode === 'pan-x' && fitOverview && activeItem.screens && (
                  <p
                    className={`text-[11px] font-mono mt-1 ${
                      isLight ? 'text-zinc-400' : 'text-zinc-500'
                    }`}
                  >
                    Click any phone to zoom in · Press Esc or click outside to close
                  </p>
                )}
                {activeItem.lightboxMode === 'scroll-y' && (
                  <p
                    className={`text-[11px] font-mono mt-1 ${
                      isLight ? 'text-zinc-400' : 'text-zinc-500'
                    }`}
                  >
                    Scroll vertically to view the full landing page · Press Esc or click outside to close
                  </p>
                )}
              </div>

              {inspectableItems.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      const prevIdx =
                        (activeIndex - 1 + inspectableItems.length) %
                        inspectableItems.length;
                      onSelectItem(inspectableItems[prevIdx].id);
                    }}
                    className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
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
                    onClick={() => {
                      const nextIdx =
                        (activeIndex + 1) % inspectableItems.length;
                      onSelectItem(inspectableItems[nextIdx].id);
                    }}
                    className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
