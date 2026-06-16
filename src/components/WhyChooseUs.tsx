'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { BadgeHelp, CircleDollarSign, ClipboardCheck, Headphones, ShieldCheck, Sparkles } from 'lucide-react';
import MotionSectionWrapper from './MotionSectionWrapper';

const reasons = [
  { title: 'سيارات بحالة ممتازة', icon: Sparkles },
  { title: 'أسعار واضحة', icon: CircleDollarSign },
  { title: 'حجز سريع', icon: ClipboardCheck },
  { title: 'دعم عبر واتساب', icon: Headphones },
  { title: 'تأجير يومي وشهري', icon: BadgeHelp },
  { title: 'إجراءات سهلة', icon: ShieldCheck },
];

export default function WhyChooseUs() {
  const reduceMotion = useReducedMotion();

  return (
    <MotionSectionWrapper className="relative overflow-hidden bg-[#030712] py-20 text-white">
      <div className="absolute left-0 top-1/4 h-80 w-80 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-3xl space-y-4 text-center">
          <h2 className="text-sm font-bold text-cyan-200">لماذا تختارنا؟</h2>
          <h3 className="text-3xl font-extrabold leading-tight sm:text-4xl">
            خدمة تأجير راقية بتفاصيل بسيطة وواضحة
          </h3>
          <p className="text-base leading-8 text-slate-400">
            نركز على جودة السيارة، سرعة التواصل، وراحة التجربة من أول رسالة حتى الاستلام.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                className="group rounded-[1.5rem] border border-white/10 bg-white/[0.055] p-6 text-right shadow-xl shadow-black/20 backdrop-blur-xl transition duration-300 hover:border-cyan-300/30 hover:bg-cyan-300/[0.07]"
                initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.28) }}
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-200 shadow-lg shadow-cyan-950/20 transition group-hover:scale-105">
                  <Icon className="h-6 w-6" />
                </div>
                <h4 className="text-lg font-extrabold text-white">{item.title}</h4>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  تجربة منظمة ومرنة تناسب المشاوير اليومية، السفر، والاحتياجات العملية.
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </MotionSectionWrapper>
  );
}
