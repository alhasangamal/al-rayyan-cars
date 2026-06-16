'use client';

import { MouseEvent, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { Car } from '@/types';
import AnimatedBackgroundGlow from './AnimatedBackgroundGlow';
import HeroCarShowcase from './HeroCarShowcase';

const whatsappText = encodeURIComponent('مرحباً، أريد حجز سيارة من موقع الريان كار');

interface PremiumHeroSectionProps {
  showcaseCars: Car[];
}

export default function PremiumHeroSection({ showcaseCars }: PremiumHeroSectionProps) {
  const reduceMotion = useReducedMotion();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    if (reduceMotion || window.innerWidth < 768) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (event.clientY - rect.top - rect.height / 2) / rect.height;
    setParallax({ x: x * 26, y: y * 20 });
  }

  return (
    <section
      className="relative isolate flex min-h-[calc(100vh-4rem)] items-center overflow-hidden bg-black py-16 text-white sm:py-20 lg:py-0"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
    >
      <AnimatedBackgroundGlow />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:px-8">
        <motion.div
          className="max-w-2xl text-right"
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-6 inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100 shadow-lg shadow-cyan-950/30 backdrop-blur">
            الريان كار… تأجير سيارات بثقة وراحة
          </div>
          <h1 className="text-4xl font-extrabold leading-[1.18] tracking-normal sm:text-6xl lg:text-7xl">
            استأجر سيارتك بسهولة وأناقة
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
            سيارات حديثة، أسعار واضحة، وخدمة موثوقة لتجربة تأجير مريحة داخل مصر.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/cars"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-cyan-400 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-[0_0_36px_rgba(34,211,238,0.35)] transition duration-300 hover:-translate-y-1 hover:bg-cyan-300 hover:shadow-[0_0_48px_rgba(34,211,238,0.55)]"
            >
              شاهد السيارات
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            </Link>
            <a
              href={`https://wa.me/201033257024?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-black/30 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-cyan-300/10 hover:shadow-[0_0_42px_rgba(14,165,233,0.28)]"
            >
              <MessageCircle className="h-4 w-4 text-cyan-200" />
              احجز عبر واتساب
            </a>
          </div>
        </motion.div>

        <motion.div
          className="relative mx-auto h-[360px] w-full max-w-3xl sm:h-[460px] lg:h-[640px]"
          style={{ x: parallax.x, y: parallax.y }}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.9, y: 30 }}
          animate={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <HeroCarShowcase cars={showcaseCars} />
        </motion.div>
      </div>
    </section>
  );
}
