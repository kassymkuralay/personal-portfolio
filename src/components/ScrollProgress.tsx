import React from 'react';
import {motion, useReducedMotion, useScroll, useSpring} from 'motion/react';

export function ScrollProgress() {
  const prefersReducedMotion = useReducedMotion();
  const {scrollYProgress} = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{scaleX}}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[var(--accent-primary)]"
    />
  );
}
