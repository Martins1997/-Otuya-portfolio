import React, { useState } from 'react';
import { MapPin } from 'lucide-react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { EASE_OUT_EXPO, StatusPingDot } from './MotionPrimitives';

interface HeroProfileBadgeProps {
  theme?: 'dark' | 'light';
}

export const HeroProfileBadge: React.FC<HeroProfileBadgeProps> = ({
  theme = 'light',
}) => {
  const isLight = theme === 'light';
  const shouldReduceMotion = useReducedMotion();

  const [hovered, setHovered] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  // Subtle 3D tilt + gentle pendulum sway on hover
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
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.14, ease: EASE_OUT_EXPO }}
      className="relative flex flex-col items-center select-none w-full max-w-[320px] sm:max-w-[340px]"
    >
      <motion.div
        style={{
          transformOrigin: 'top center',
          rotate: shouldReduceMotion ? 0 : swayRotate,
        }}
        className="w-full flex flex-col items-center"
      >
        {/* Extended Woven Lanyard Strap with Subtle "M" Monogram */}
        <div
          aria-hidden="true"
          className="relative z-20 flex flex-col items-center -mb-5 pointer-events-none"
        >
          {/* Top soft fade on mobile/tablet where strap doesn't hit viewport header edge */}
          <div
            className={`lg:hidden absolute top-0 left-1/2 -translate-x-1/2 w-24 h-8 z-10 ${
              isLight
                ? 'bg-gradient-to-b from-[#fafaf9] to-transparent'
                : 'bg-gradient-to-b from-[#09090b] to-transparent'
            }`}
          />

          {/* Main Long Woven Ribbon Strap */}
          <div
            className="relative w-[52px] h-[96px] sm:h-[112px] lg:h-[132px] overflow-hidden shadow-[0_12px_24px_-8px_rgba(0,0,0,0.6)] border-x border-white/10"
            style={{
              backgroundColor: '#141517',
              backgroundImage:
                'repeating-linear-gradient(135deg, rgba(255,255,255,0.045) 0px, rgba(255,255,255,0.045) 1.5px, transparent 1.5px, transparent 4px), linear-gradient(90deg, rgba(0,0,0,0.5) 0%, rgba(255,255,255,0.06) 24%, rgba(255,255,255,0.03) 50%, rgba(0,0,0,0.45) 100%)',
            }}
          >
            {/* Subtle top edge fold shadow */}
            <div className="absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-black/50 to-transparent" />

            {/* Crisp Geometric "M" Monogram woven onto strap */}
            <div className="absolute inset-x-0 bottom-7 flex items-center justify-center">
              <svg
                viewBox="0 0 36 26"
                className="w-7 h-5 text-zinc-300/80 drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]"
                fill="currentColor"
              >
                <path d="M3 23V3h6.4l8.6 11.4L26.6 3H33v20h-5.6V11.2L18 23h-0.1L8.6 11.2V23H3z" />
              </svg>
            </div>

            {/* Horizontal stitched hem near clip fold */}
            <div className="absolute inset-x-1.5 bottom-2.5 border-t border-dashed border-white/20" />
          </div>

          {/* Metallic Wire Loop + Brushed Chrome Clasp */}
          <div className="relative flex flex-col items-center -mt-1">
            {/* Wire bail loop */}
            <div className="w-11 h-5 rounded-md border-[2.5px] border-zinc-300/85 bg-transparent shadow-[0_2px_6px_rgba(0,0,0,0.55)]" />
            {/* Brushed metal clamp body */}
            <div className="relative -mt-2.5 w-8 h-9 rounded-md bg-gradient-to-b from-zinc-200 via-zinc-400 to-zinc-700 border border-white/30 shadow-[0_6px_14px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.75)] flex items-center justify-center">
              <div className="w-[22px] h-[22px] rounded-[3px] bg-gradient-to-b from-zinc-500/40 via-zinc-700/50 to-zinc-900/70 border border-white/15" />
            </div>
          </div>
        </div>

        {/* Interactive 3D Transparent-Frame Designer Profile Card */}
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
          className={`relative w-full rounded-[28px] overflow-hidden border transition-shadow duration-300 flex flex-col bg-transparent ${
            isLight
              ? 'border-zinc-900/12 shadow-[0_24px_56px_-16px_rgba(24,24,27,0.16),0_0_0_1px_rgba(16,185,129,0.14)]'
              : 'border-emerald-400/30 shadow-[0_32px_72px_-12px_rgba(0,0,0,0.85),0_0_40px_-10px_rgba(52,211,153,0.22)]'
          }`}
        >
          {/* Card Punch-Hole Slot Detail */}
          <div
            aria-hidden="true"
            className={`relative z-10 mx-auto mt-3 w-14 h-3 rounded-full border shadow-inner ${
              isLight
                ? 'bg-[#fafaf9] border-zinc-300/90'
                : 'bg-[#09090b] border-white/15'
            }`}
          />

          {/* Top Row: DESIGNER PROFILE + Green Available Pill */}
          <div className="relative z-10 px-5 pt-3 pb-3.5 flex items-center justify-between gap-2 bg-transparent">
            <span
              className={`font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.16em] ${
                isLight ? 'text-zinc-700' : 'text-zinc-300'
              }`}
            >
              DESIGNER PROFILE
            </span>

            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-medium ${
                isLight
                  ? 'bg-emerald-50 border-emerald-200/90 text-emerald-800'
                  : 'bg-emerald-500/10 border-emerald-400/30 text-emerald-300'
              }`}
            >
              <StatusPingDot />
              <span>Available</span>
            </span>
          </div>

          {/* Crisp, Unobstructed Full-Width Vertical Portrait with Smooth Bottom Eased Scrim */}
          <div className="relative w-full aspect-[4/5] overflow-hidden">
            <img
              src="/assets/aistudio/image_ea10104c.png"
              alt="Otuya Martins — Product Designer"
              className="w-full h-full object-cover object-top block"
            />

            {/* Smooth Warm Obsidian Multi-Stop Eased Bottom Gradient Scrim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10"
              style={{
                background:
                  'linear-gradient(to top, rgba(12, 10, 9, 0.78) 0%, rgba(12, 10, 9, 0.50) 18%, rgba(12, 10, 9, 0.22) 34%, rgba(12, 10, 9, 0.06) 46%, rgba(12, 10, 9, 0) 56%)',
              }}
            />

            {/* Transparent Bottom Identity Overlay (Crisp Off-White Text) */}
            <div className="absolute inset-x-0 bottom-0 z-20 px-6 pb-5 pt-6 text-center flex flex-col items-center bg-transparent">
              <h2 className="text-xl sm:text-[23px] font-bold font-display tracking-tight leading-tight text-[#fafaf9]">
                Otuya Martins
              </h2>
              <p className="text-sm font-normal mt-0.5 text-zinc-200">
                Product Designer
              </p>
              <div className="mt-1.5 inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-emerald-300">
                <MapPin className="w-3.5 h-3.5 shrink-0 fill-emerald-400/20" />
                <span>Lagos, Nigeria</span>
              </div>
            </div>
          </div>

          {/* Subtle Inset Edge Rim Accent */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 z-20 rounded-[28px] ring-1 ring-inset ${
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
  );
};
