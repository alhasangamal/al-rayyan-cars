'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { CarFront, MessageCircle, Sparkles } from 'lucide-react';
import MotionSectionWrapper from './MotionSectionWrapper';

const steps = [
  { title: 'اختر السيارة', icon: CarFront },
  { title: 'تواصل معنا', icon: MessageCircle },
  { title: 'استلم السيارة', icon: Sparkles },
];

export default function HowItWorks() {
  const reduceMotion = useReducedMotion();

  return (
    <MotionSectionWrapper className="relative overflow-hidden bg-black py-20 text-white">
      <div className="absolute inset-x-12 top-1/2 h-px bg-gradient-to-l from-transparent via-cyan-300/25 to-transparent" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 space-y-4 text-center">
          <h2 className="text-sm font-bold text-cyan-200">طريقة الحجز</h2>
          <h3 className="text-3xl font-extrabold sm:text-4xl">ثلاث خطوات وتنطلق</h3>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                className="relative rounded-[1.75rem] border border-white/10 bg-white/[0.055] p-7 text-center shadow-2xl shadow-black/20 backdrop-blur-xl"
                initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: Math.min(index * 0.1, 0.25), ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-300/10 text-cyan-100 shadow-[0_0_35px_rgba(34,211,238,0.18)]">
                  <Icon className="h-7 w-7" />
                </div>
                <p className="text-sm font-bold text-cyan-200">0{index + 1}</p>
                <h4 className="mt-2 text-xl font-extrabold">{step.title}</h4>
              </motion.div>
            );
          })}
        </div>
      </div>
    </MotionSectionWrapper>
  );
}
