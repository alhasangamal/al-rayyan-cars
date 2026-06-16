'use client';

import { motion, useReducedMotion } from 'framer-motion';

export default function AnimatedBackgroundGlow() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(34,211,238,0.16),transparent_34%),linear-gradient(135deg,rgba(8,47,73,0.34),transparent_35%),#030712]" />
      <motion.div
        aria-hidden="true"
        className="absolute -top-40 right-1/4 h-[28rem] w-[28rem] rounded-full bg-cyan-400/20 blur-3xl"
        animate={reduceMotion ? undefined : { x: [0, 34, -18, 0], y: [0, 18, 38, 0], scale: [1, 1.08, 0.96, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute bottom-4 left-8 h-[24rem] w-[24rem] rounded-full bg-blue-600/20 blur-3xl"
        animate={reduceMotion ? undefined : { x: [0, -24, 20, 0], y: [0, -18, 16, 0], scale: [1, 0.94, 1.08, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30" />
      <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-black to-transparent" />
    </div>
  );
}
