'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  MotionConfig,
  motion,
  useInView,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const shouldReduce = useReducedMotion();
  return (
    <motion.div
      initial={shouldReduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGroup({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.06 } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const shouldReduce = useReducedMotion();
  return (
    <motion.div
      variants={{
        hidden: shouldReduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({
  value,
  className,
}: {
  value: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const shouldReduce = useReducedMotion();
  const [display, setDisplay] = useState(shouldReduce ? value : 0);

  useEffect(() => {
    if (shouldReduce) {
      setDisplay(value);
      return;
    }
    if (!inView) return;
    const duration = 900;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, shouldReduce, value]);

  const formatted =
    display >= 1_000_000
      ? `${(display / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`
      : display >= 1_000
        ? `${(display / 1_000).toFixed(1).replace(/\.0$/, '')}K`
        : new Intl.NumberFormat('en-US').format(display);

  return (
    <span ref={ref} className={className}>
      {formatted}
    </span>
  );
}

export function SectionDivider() {
  const shouldReduce = useReducedMotion();
  return (
    <div className="relative h-px w-full overflow-hidden bg-surface-border/40">
      <motion.div
        initial={shouldReduce ? { x: '0%' } : { x: '-100%' }}
        whileInView={{ x: '100%' }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="h-full w-1/2 bg-gradient-to-r from-transparent via-nova-violet/70 to-transparent"
      />
    </div>
  );
}

const PARTICLES = [
  { left: '8%', top: '18%', size: 3, delay: 0, duration: 7 },
  { left: '22%', top: '65%', size: 2, delay: 1.2, duration: 9 },
  { left: '38%', top: '28%', size: 2.5, delay: 0.6, duration: 8 },
  { left: '54%', top: '72%', size: 3, delay: 2, duration: 10 },
  { left: '71%', top: '22%', size: 2, delay: 1.5, duration: 7.5 },
  { left: '86%', top: '58%', size: 3, delay: 0.4, duration: 9.5 },
  { left: '92%', top: '14%', size: 2, delay: 2.2, duration: 8.5 },
];

export function AmbientBackdrop() {
  const shouldReduce = useReducedMotion();
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 nova-grid-bg opacity-45" />
      <motion.div
        animate={
          shouldReduce
            ? undefined
            : { x: [0, 32, -20, 0], y: [0, -18, 22, 0], scale: [1, 1.06, 0.96, 1] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-28 left-1/4 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-nova-purple/18 blur-[130px]"
      />
      <motion.div
        animate={
          shouldReduce
            ? undefined
            : { x: [0, -28, 18, 0], y: [0, 24, -14, 0], scale: [1, 0.95, 1.05, 1] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-24 right-1/4 h-[380px] w-[540px] translate-x-1/2 rounded-full bg-nova-blue/14 blur-[130px]"
      />
      {!shouldReduce &&
        PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
            animate={{ y: [0, -20, 0], opacity: [0.18, 0.6, 0.18] }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full bg-nova-cyan/80 shadow-[0_0_8px_rgba(34,211,238,0.65)]"
          />
        ))}
    </div>
  );
}

/**
 * Subtle desktop-only ambient cursor glow. Automatically disabled on touch
 * devices and when prefers-reduced-motion is enabled.
 */
export function CustomCursorGlow() {
  const shouldReduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const x = useSpring(-200, { stiffness: 180, damping: 28, mass: 0.5 });
  const y = useSpring(-200, { stiffness: 180, damping: 28, mass: 0.5 });

  useEffect(() => {
    if (shouldReduce) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;
    setEnabled(true);
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [shouldReduce, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-30 hidden h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-nova-purple/[0.06] blur-[70px] lg:block"
    />
  );
}
