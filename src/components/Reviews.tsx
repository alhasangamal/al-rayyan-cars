'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import MotionSectionWrapper from './MotionSectionWrapper';

const testimonials = [
  {
    name: 'أحمد محمود',
    content: 'السيارة كانت نظيفة وجاهزة في الموعد، والحجز عبر واتساب كان سريع وواضح.',
    rating: 5,
  },
  {
    name: 'سارة عبد الرحمن',
    content: 'استلمت السيارة بسهولة خلال زيارتي لمصر. تعامل محترم وأسعار واضحة من البداية.',
    rating: 5,
  },
  {
    name: 'محمد علي',
    content: 'أكثر ما أعجبني هو الالتزام بالمواعيد وحالة السيارة الممتازة. تجربة راقية جداً.',
    rating: 5,
  },
];

export default function Reviews() {
  const reduceMotion = useReducedMotion();

  return (
    <MotionSectionWrapper className="relative overflow-hidden bg-[#030712] py-20 text-white">
      <div className="absolute right-1/3 top-0 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-3xl space-y-4 text-center">
          <h2 className="text-sm font-bold text-cyan-200">آراء العملاء</h2>
          <h3 className="text-3xl font-extrabold leading-tight sm:text-4xl">ثقة تبدأ من أول رحلة</h3>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((review, index) => (
            <motion.article
              key={review.name}
              className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.055] p-7 text-right shadow-xl shadow-black/20 backdrop-blur-xl"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.22 }}
              transition={{ duration: 0.58, delay: Math.min(index * 0.08, 0.22) }}
            >
              <Quote className="absolute left-6 top-6 h-10 w-10 text-cyan-200/10" />
              <div className="mb-5 flex gap-1">
                {Array.from({ length: review.rating }).map((_, starIndex) => (
                  <Star key={starIndex} className="h-4 w-4 fill-cyan-200 text-cyan-200" />
                ))}
              </div>
              <p className="relative z-10 min-h-24 text-sm leading-8 text-slate-300">“{review.content}”</p>
              <div className="mt-6 border-t border-white/10 pt-5">
                <h4 className="font-extrabold text-white">{review.name}</h4>
                <p className="mt-1 text-xs font-semibold text-cyan-200">عميل موثوق</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </MotionSectionWrapper>
  );
}
