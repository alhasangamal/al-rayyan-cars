'use client';

import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Compass, Sparkles } from 'lucide-react';

interface LoadingRoadAnimationProps {
  fullScreen?: boolean;
  duration?: number;
  loop?: boolean;
}

const statusMessages = [
  'جاري تهيئة الواجهة السينمائية الفاخرة...',
  'تحميل أسطول السيارات الرياضية والفاخرة...',
  'التحقق من تفضيلات القيادة الخاصة بك...',
  'مزامنة أنظمة الحجز والدفع الآمنة...',
  'جاهز للانطلاق، اربط حزام الأمان...'
];

const lineConfigs = [
  { width: '60px', top: '15%', duration: 1.0, delay: 0 },
  { width: '90px', top: '29%', duration: 1.4, delay: 0.2 },
  { width: '45px', top: '43%', duration: 0.8, delay: 0.4 },
  { width: '75px', top: '57%', duration: 1.2, delay: 0.1 },
  { width: '110px', top: '71%', duration: 1.6, delay: 0.3 },
  { width: '50px', top: '85%', duration: 0.9, delay: 0.5 },
];

export default function LoadingRoadAnimation({
  fullScreen = false,
  duration = 6,
  loop = true,
}: LoadingRoadAnimationProps) {
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);

  const minHeightClass = fullScreen ? 'min-h-screen' : 'min-h-[calc(100vh-4rem)]';

  // Progress animation
  useEffect(() => {
    if (!loop) {
      const startTime = Date.now();
      
      const interval = setInterval(() => {
        const now = Date.now();
        const elapsed = now - startTime;
        const pct = Math.min(100, (elapsed / (duration * 1000)) * 100);
        setProgress(pct);
        if (pct >= 100) {
          clearInterval(interval);
        }
      }, 16);
      return () => clearInterval(interval);
    } else {
      // Loop mode: progress repeats from 0 to 100
      const startTime = Date.now();
      const interval = setInterval(() => {
        const now = Date.now();
        const elapsed = (now - startTime) % (duration * 1000);
        const pct = (elapsed / (duration * 1000)) * 100;
        setProgress(pct);
      }, 16);
      return () => clearInterval(interval);
    }
  }, [duration, loop]);

  // Rotate status messages
  useEffect(() => {
    const interval = setInterval(() => {
      setStatusIndex((prev) => (prev + 1) % statusMessages.length);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  // Convert English digits to Arabic digits for premium RTL feel
  const toArabicDigits = (num: number) => {
    const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    return num.toString().replace(/\d/g, (d) => arabicDigits[parseInt(d)]);
  };

  const currentSpeed = Math.round(progress * 2.4); // accelerates up to 240 km/h

  return (
    <div className={`relative ${minHeightClass} flex items-center justify-center overflow-hidden bg-black text-white`} dir="rtl">
      {/* Background radial and grid effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(34,211,238,0.18),transparent_40%),radial-gradient(circle_at_80%_60%,rgba(37,99,235,0.12),transparent_40%),#020617]" />
      
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.04)_1px,transparent_1px)] bg-[size:60px_60px] opacity-40 pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-2xl px-6 py-10 md:py-14 text-center">
        
        {/* Brand Reveal Header */}
        <div className="mb-10 flex flex-col items-center">
          <motion.div
            initial={reduceMotion ? false : { scale: 0.8, opacity: 0 }}
            animate={reduceMotion ? undefined : { scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-950/20 shadow-[0_0_24px_rgba(34,211,238,0.2)]"
          >
            <Compass className="h-7 w-7 text-cyan-400 animate-pulse" />
          </motion.div>
          
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: -15 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="bg-gradient-to-r from-white via-cyan-100 to-cyan-300 bg-clip-text text-3xl font-black tracking-wide text-transparent sm:text-4xl"
          >
            الريان لـتأجير السيارات
          </motion.h1>
          
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: -10 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="mt-2 text-xs font-semibold tracking-[0.2em] text-cyan-400/70 uppercase sm:text-sm"
            dir="ltr"
          >
            AL RAYYAN CAR RENTAL
          </motion.p>
        </div>

        {/* Premium Wireframe Car Display Area */}
        <div className="relative mx-auto my-12 flex h-40 max-w-lg items-center justify-center overflow-hidden rounded-2xl border border-white/5 bg-slate-950/40 p-4 shadow-[0_0_40px_rgba(0,0,0,0.5)] backdrop-blur-sm">
          
          {/* Passing speed lines in background */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20" dir="ltr">
            {lineConfigs.map((config, i) => (
              <motion.div
                key={i}
                className="absolute h-[1.5px] bg-gradient-to-l from-transparent via-cyan-400 to-transparent rounded-full"
                style={{
                  width: config.width,
                  top: config.top,
                  left: '100%',
                }}
                animate={reduceMotion ? undefined : {
                  x: [0, -700],
                }}
                transition={{
                  duration: config.duration,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: config.delay,
                }}
              />
            ))}
          </div>

          {/* Under-car neon glow */}
          <div className="absolute bottom-6 left-1/2 h-4 w-72 -translate-x-1/2 rounded-full bg-cyan-500/25 blur-md" />

          {/* Vector Car Outline */}
          <div className="relative z-10 w-full max-w-[280px] sm:max-w-[340px]">
            <svg viewBox="0 0 300 100" className="w-full h-auto text-cyan-400">
              <defs>
                <linearGradient id="carGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.2" />
                  <stop offset="50%" stopColor="#22d3ee" stopOpacity="1" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.2" />
                </linearGradient>
                <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="2.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Sleek luxury car profile path */}
              <motion.path
                d="M 15 68 L 25 68 C 25 50, 55 50, 55 68 L 185 68 C 185 50, 215 50, 215 68 L 275 68 C 285 68, 285 60, 275 58 C 255 56, 235 48, 215 35 C 195 18, 145 15, 115 15 C 85 15, 55 35, 30 50 C 15 55, 10 62, 15 68 Z"
                fill="none"
                stroke="url(#carGlow)"
                strokeWidth="2.5"
                filter="url(#neonGlow)"
                initial={reduceMotion ? undefined : { strokeDasharray: 800, strokeDashoffset: 800 }}
                animate={reduceMotion ? undefined : { strokeDashoffset: [800, 0, -800] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />

              {/* Rims Outlines */}
              <circle cx="40" cy="68" r="14" fill="none" stroke="#22d3ee" strokeWidth="1.5" filter="url(#neonGlow)" opacity="0.6" />
              <circle cx="200" cy="68" r="14" fill="none" stroke="#22d3ee" strokeWidth="1.5" filter="url(#neonGlow)" opacity="0.6" />

              {/* Spinning rims details */}
              <motion.path
                d="M 40 54 L 40 82 M 26 68 L 54 68 M 30 58 L 50 78 M 30 78 L 50 58"
                stroke="#22d3ee"
                strokeWidth="1.5"
                animate={reduceMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "40px 68px" }}
              />
              <motion.path
                d="M 200 54 L 200 82 M 186 68 L 214 68 M 190 58 L 210 78 M 190 78 L 210 58"
                stroke="#22d3ee"
                strokeWidth="1.5"
                animate={reduceMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "200px 68px" }}
              />
            </svg>
          </div>
        </div>

        {/* Speedometer and Progress indicator */}
        <div className="mx-auto max-w-sm">
          <div className="mb-4 flex items-end justify-between px-2 font-mono">
            
            {/* Speedometer counter */}
            <div className="flex flex-col items-start">
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">السرعة الحالية</span>
              <div className="flex items-baseline gap-1 mt-1 text-cyan-300">
                <span className="text-3xl font-black tracking-tight">{toArabicDigits(currentSpeed)}</span>
                <span className="text-xs font-bold font-sans text-slate-400">كم / ساعة</span>
              </div>
            </div>

            {/* Percentage loader */}
            <div className="flex flex-col items-end">
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">التحميل</span>
              <div className="flex items-baseline gap-0.5 mt-1 text-white font-black">
                <span className="text-3xl tracking-tight">{toArabicDigits(Math.round(progress))}</span>
                <span className="text-base text-slate-400">%</span>
              </div>
            </div>
          </div>

          {/* Glowing Premium Progress Track */}
          <div className="relative h-2 w-full overflow-hidden rounded-full bg-slate-900 border border-white/5">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.6)]"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut' }}
            />
            {/* Glowing lead edge of progress */}
            <motion.div
              className="absolute top-0 h-full w-8 bg-gradient-to-r from-transparent to-white/40 blur-xs"
              style={{ left: `calc(${progress}% - 32px)` }}
            />
          </div>
        </div>

        {/* Interactive Fading Status Text */}
        <div className="mt-8 h-8 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={statusIndex}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="text-sm font-medium text-slate-400 flex items-center justify-center gap-2"
            >
              <Sparkles className="h-4 w-4 text-cyan-400 animate-spin" style={{ animationDuration: '3s' }} />
              {statusMessages[statusIndex]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
