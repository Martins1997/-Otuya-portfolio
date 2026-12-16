import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

export const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Fixed 2px top scroll progress bar with spring physics and soft glow.
 */
export const ScrollProgressBar: React.FC<{ theme: 'dark' | 'light' }> = ({ theme }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const isLight = theme === 'light';

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        transformOrigin: '0% 50%',
        boxShadow: isLight
          ? '0 0 10px rgba(217, 119, 6, 0.35)'
          : '0 0 14px rgba(245, 158, 11, 0.55)',
      }}
      className={`fixed top-0 left-0 right-0 h-[2px] z-[80] pointer-events-none ${
        isLight
          ? 'bg-gradient-to-r from-amber-600 via-amber-500 to-amber-400'
          : 'bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-300'
      }`}
    />
  );
};

/**
 * Subtle global radial mouse spotlight that follows cursor movement on desktop pointers.
 */
export const AmbientCursorGlow: React.FC<{ theme: 'dark' | 'light' }> = ({ theme }) => {
  const shouldReduceMotion = useReducedMotion();
  const [pos, setPos] = useState({ x: -600, y: -600 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const isFinePointer = window.matchMedia?.('(pointer: fine)').matches;
    if (!isFinePointer) return;

    setEnabled(true);
    let rafId = 0;
    let nextX = -600;
    let nextY = -600;

    const handleMove = (e: MouseEvent) => {
      nextX = e.clientX;
      nextY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          setPos({ x: nextX, y: nextY });
          rafId = 0;
        });
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [shouldReduceMotion]);

  if (!enabled || shouldReduceMotion) return null;

  const isLight = theme === 'light';
  const glowColor = isLight
    ? 'rgba(217, 119, 6, 0.055)'
    : 'rgba(245, 158, 11, 0.075)';

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[1] transition-opacity duration-300"
      style={{
        background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, ${glowColor}, transparent 70%)`,
      }}
    />
  );
};

/**
 * Interactive WebGL simplex-noise fluid ribbon & subtle grid shader backdrop.
 * Automatically pauses when offscreen or tab-hidden and respects prefers-reduced-motion.
 */
export const AmbientShaderBackground: React.FC<{ theme: 'dark' | 'light' }> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(theme);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
    });
    if (!gl) return;

    const vertexSource = `
      attribute vec2 a_position;
      void main() {
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const fragmentSource = `
      precision mediump float;
      uniform float u_time;
      uniform vec2 u_resolution;
      uniform vec2 u_mouse;
      uniform vec3 u_accent;
      uniform float u_light;

      vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

      float snoise(vec2 v) {
        const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                            -0.577350269189626, 0.024390243902439);
        vec2 i  = floor(v + dot(v, C.yy));
        vec2 x0 = v - i + dot(i, C.xx);
        vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
        vec4 x12 = x0.xyxy + C.xxzz;
        x12.xy -= i1;
        i = mod289(i);
        vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
        vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
        m = m * m;
        m = m * m;
        vec3 x = 2.0 * fract(p * C.www) - 1.0;
        vec3 h = abs(x) - 0.5;
        vec3 ox = floor(x + 0.5);
        vec3 a0 = x - ox;
        m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
        vec3 g;
        g.x  = a0.x  * x0.x  + h.x  * x0.y;
        g.yz = a0.yz * x12.xz + h.yz * x12.yw;
        return 130.0 * dot(m, g);
      }

      void main() {
        vec2 uvNorm = gl_FragCoord.xy / max(u_resolution.xy, vec2(1.0));
        vec2 st = uvNorm;
        vec2 mouse = u_mouse / max(u_resolution.xy, vec2(1.0));
        float aspect = u_resolution.x / max(u_resolution.y, 1.0);
        st.x *= aspect;
        mouse.x *= aspect;

        float t = u_time * 0.16;
        float n1 = snoise(st * 1.65 + vec2(t * 0.4, -t * 0.24));
        float n2 = snoise(st * 3.1 - vec2(n1 * 0.52, t * 0.32));
        float n3 = snoise(st * 5.6 + vec2(n2 * 0.34, n1 * 0.42));

        float mouseDist = length(st - mouse);
        float mouseRipple = sin(mouseDist * 15.0 - u_time * 2.8) * exp(-mouseDist * 3.5);
        float fluidField = n1 * 0.5 + n2 * 0.35 + n3 * 0.15 + mouseRipple * 0.16;

        vec3 bgDark = mix(vec3(0.035, 0.035, 0.043), vec3(0.98, 0.98, 0.976), u_light);
        vec3 bgDeep = mix(u_accent * 0.13, mix(vec3(0.96, 0.95, 0.93), u_accent * 0.22, 0.28), u_light);

        float ribbon = smoothstep(0.10, 0.48, fluidField) * smoothstep(0.88, 0.42, fluidField);
        float glow = exp(-abs(fluidField - 0.24) * 4.2);

        vec2 gridUv = fract(st * 18.0) - 0.5;
        float gridLine = smoothstep(0.47, 0.5, max(abs(gridUv.x), abs(gridUv.y)));

        vec3 color = mix(bgDark, bgDeep, smoothstep(-0.6, 0.6, fluidField));
        color += u_accent * ribbon * 0.34 * (1.0 - u_light * 0.62);
        color += mix(u_accent, vec3(1.0), 0.35) * glow * 0.20 * (1.0 - u_light * 0.65);
        color += u_accent * gridLine * (0.045 - u_light * 0.015);

        float vignette = uvNorm.x * uvNorm.y * (1.0 - uvNorm.x) * (1.0 - uvNorm.y);
        vignette = clamp(pow(16.0 * vignette, 0.28), 0.28, 1.0);
        vec3 finalColor = mix(color * vignette, color, u_light * 0.78);
        gl_FragColor = vec4(finalColor, 0.88);
      }
    `;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, vertexSource);
    const fs = compileShader(gl.FRAGMENT_SHADER, fragmentSource);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(program, 'u_time');
    const uRes = gl.getUniformLocation(program, 'u_resolution');
    const uMouse = gl.getUniformLocation(program, 'u_mouse');
    const uAccent = gl.getUniformLocation(program, 'u_accent');
    const uLight = gl.getUniformLocation(program, 'u_light');

    const resize = () => {
      const parent = canvas.parentElement;
      const w = parent?.clientWidth || 1200;
      const h = parent?.clientHeight || 600;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const cw = Math.floor(w * dpr);
      const ch = Math.floor(h * dpr);
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }
    };
    resize();

    const ro =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (ro && canvas.parentElement) ro.observe(canvas.parentElement);

    let isVisible = true;
    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isVisible = entries[0]?.isIntersecting ?? true;
            },
            { threshold: 0.02 }
          )
        : null;
    if (io) io.observe(canvas);

    const targetMouse = { x: 0.5, y: 0.5 };
    const currentMouse = { x: 0.5, y: 0.5 };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetMouse.x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      targetMouse.y = Math.min(1, Math.max(0, 1 - (e.clientY - rect.top) / rect.height));
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      rafId = window.requestAnimationFrame(render);
      if (!isVisible || document.hidden) return;

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.08;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.08;

      const isLight = themeRef.current === 'light';
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uTime, (now - start) * 0.001);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouse, currentMouse.x * canvas.width, currentMouse.y * canvas.height);
      if (isLight) {
        gl.uniform3f(uAccent, 0.85, 0.52, 0.12);
      } else {
        gl.uniform3f(uAccent, 0.96, 0.62, 0.08);
      }
      gl.uniform1f(uLight, isLight ? 1.0 : 0.0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      ro?.disconnect();
      io?.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none opacity-80"
    />
  );
};

interface TiltSpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  theme?: 'dark' | 'light';
  delay?: number;
  tiltRangeX?: number;
  tiltRangeY?: number;
  enableTilt?: boolean;
  hoverLift?: number;
}

/**
 * 3D perspective tilt + radial cursor spotlight card matching Tema Portfolio's signature motion.
 */
export const TiltSpotlightCard: React.FC<TiltSpotlightCardProps> = ({
  children,
  className = '',
  theme = 'light',
  delay = 0,
  tiltRangeX = 4.5,
  tiltRangeY = 5.5,
  enableTilt = true,
  hoverLift = -4,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [spot, setSpot] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(my, [-0.5, 0.5], [tiltRangeX, -tiltRangeX]),
    { stiffness: 220, damping: 22 }
  );
  const rotateY = useSpring(
    useTransform(mx, [-0.5, 0.5], [-tiltRangeY, tiltRangeY]),
    { stiffness: 220, damping: 22 }
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const a = (e.clientX - rect.left) / rect.width;
    const b = (e.clientY - rect.top) / rect.height;
    setSpot({ x: a * 100, y: b * 100 });
    if (enableTilt) {
      mx.set(a - 0.5);
      my.set(b - 0.5);
    }
  };

  const handleMouseEnter = () => setHovered(true);

  const handleMouseLeave = () => {
    setHovered(false);
    setSpot({ x: 50, y: 50 });
    mx.set(0);
    my.set(0);
  };

  const isLight = theme === 'light';
  const spotlightAlpha = isLight ? '0.11' : '0.15';

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      whileHover={shouldReduceMotion ? undefined : { y: hoverLift }}
      transition={{
        duration: 0.4,
        delay: Math.min(delay, 0.24),
        ease: EASE_OUT_EXPO,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={
        shouldReduceMotion || !enableTilt
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 900,
              willChange: 'transform',
            }
      }
      className={`relative ${className}`}
    >
      {/* Dynamic cursor-tracking radial card glow */}
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-[1]"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(340px circle at ${spot.x}% ${spot.y}%, rgba(245, 158, 11, ${spotlightAlpha}), transparent 65%)`,
          }}
        />
      )}
      <div className="relative z-[2] h-full flex flex-col">{children}</div>
    </motion.div>
  );
};

/**
 * Dual-layer pulsing status indicator matching Tema's availability badge ping.
 */
export const StatusPingDot: React.FC<{ className?: string }> = ({ className = '' }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <span className={`relative inline-flex items-center justify-center w-2 h-2 shrink-0 ${className}`}>
      {!shouldReduceMotion && (
        <span
          aria-hidden="true"
          className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 animate-status-halo"
        />
      )}
      <span
        className={`relative inline-flex w-2 h-2 rounded-full bg-emerald-500 ${
          shouldReduceMotion ? '' : 'animate-status-pulse'
        }`}
      />
    </span>
  );
};

/**
 * Floating spring-animated "↑ TOP" pill that appears after scrolling down.
 */
export const FloatingBackToTop: React.FC<{
  theme: 'dark' | 'light';
  hidden?: boolean;
}> = ({ theme, hidden = false }) => {
  const [visible, setVisible] = useState(false);
  const [footerInView, setFooterInView] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 420);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const footerEl = document.getElementById('site-footer');
    if (!footerEl || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        setFooterInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.05 }
    );
    observer.observe(footerEl);
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isLight = theme === 'light';

  return (
    <AnimatePresence>
      {visible && !hidden && !footerInView && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={{ opacity: 0, y: 18, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.9 }}
          whileHover={{ y: -2, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 340, damping: 24 }}
          className={`fixed bottom-6 right-5 sm:right-7 z-40 min-h-[44px] min-w-[44px] px-5 py-3 rounded-full border font-mono text-xs font-semibold tracking-wider backdrop-blur-md shadow-lg cursor-pointer transition-colors ${
            isLight
              ? 'bg-[#fef9ee]/95 hover:bg-[#1d1407] text-[#1d1407] hover:text-[#fffbf2] border-[#e6d2ab] hover:border-[#1d1407] shadow-[#1d1407]/10'
              : 'bg-[#1c150a]/95 hover:bg-[#fdf3de] text-[#fdf4e2] hover:text-[#1a1105] border-[#453318] hover:border-[#fdf3de] shadow-black/50'
          }`}
        >
          ↑ TOP
        </motion.button>
      )}
    </AnimatePresence>
  );
};
