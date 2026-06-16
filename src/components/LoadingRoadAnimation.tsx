'use client';

import { motion, useReducedMotion } from 'framer-motion';

interface LoadingRoadAnimationProps {
  fullScreen?: boolean;
  duration?: number;
  loop?: boolean;
}

export default function LoadingRoadAnimation({
  fullScreen = false,
  duration = 6,
  loop = true,
}: LoadingRoadAnimationProps) {
  const reduceMotion = useReducedMotion();
  const minHeightClass = fullScreen ? 'min-h-screen' : 'min-h-[calc(100vh-4rem)]';
  const animationTransition = loop
    ? { duration, repeat: Infinity, repeatDelay: 1, ease: [0.25, 0.8, 0.25, 1] as const }
    : { duration, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <div className={`relative ${minHeightClass} overflow-hidden bg-black text-white`} dir="ltr">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(34,211,238,0.16),transparent_30%),radial-gradient(circle_at_82%_52%,rgba(37,99,235,0.12),transparent_34%),#020617]" />

      <div className={`relative z-10 flex ${minHeightClass} flex-col items-center justify-center px-5`}>
        <div className="absolute top-16 z-30 text-center sm:top-20" dir="rtl">
          <motion.p
            className="text-4xl font-extrabold text-white sm:text-6xl"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            الريان كار
          </motion.p>
          <motion.p
            className="mt-3 text-lg font-bold text-cyan-200 sm:text-2xl"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            تأجير سيارات بثقة وراحة
          </motion.p>
        </div>

        <div className="relative h-52 w-screen sm:h-64">
          <div className="absolute inset-x-0 top-1/2 h-24 -translate-y-1/2 bg-slate-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),inset_0_-1px_0_rgba(255,255,255,0.08),0_0_55px_rgba(34,211,238,0.16)] sm:h-28" />
          <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 bg-cyan-200/45 shadow-[0_0_24px_rgba(103,232,249,0.55)]" />
          <motion.div
            className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[linear-gradient(90deg,transparent_0_8%,rgba(255,255,255,0.72)_8%_18%,transparent_18%_30%)] bg-[length:120px_1px]"
            animate={reduceMotion ? undefined : { backgroundPositionX: ['0px', '-240px'] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
          />

          <div className="absolute left-10 top-1/2 z-20 h-32 w-5 -translate-y-1/2 overflow-hidden rounded-sm border border-white/25 bg-white/10 sm:left-16 sm:h-40 sm:w-6">
            <div className="grid h-full grid-rows-8">
              {Array.from({ length: 8 }).map((_, index) => (
                <span key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-black'} />
              ))}
            </div>
          </div>

          <motion.div
            className="absolute right-8 top-1/2 z-30 flex h-20 w-20 -translate-y-1/2 items-center justify-center rounded-full bg-cyan-300/10 text-6xl shadow-[0_0_36px_rgba(34,211,238,0.22)] will-change-transform sm:right-16 sm:h-24 sm:w-24 sm:text-7xl"
            initial={reduceMotion ? { x: 0 } : { x: 0 }}
            animate={reduceMotion ? { x: 0 } : { x: loop ? ['0vw', 'calc(-100vw + 9rem)', 'calc(-100vw + 9rem)'] : 'calc(-100vw + 9rem)' }}
            transition={animationTransition}
            aria-label="سيارة تتحرك نحو خط النهاية"
          >
            🚗
          </motion.div>
        </div>

        <div className="absolute bottom-16 left-1/2 h-1 w-64 -translate-x-1/2 overflow-hidden rounded-full bg-white/10 sm:bottom-20 sm:w-80">
          <motion.div
            className="h-full rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(103,232,249,0.8)]"
            animate={reduceMotion ? { width: '82%' } : { width: loop ? ['10%', '96%', '10%'] : '96%' }}
            transition={animationTransition}
          />
        </div>
      </div>
    </div>
  );
}
