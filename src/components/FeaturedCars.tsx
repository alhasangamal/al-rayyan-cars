'use client';

import { Car } from '@/types';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import LuxuryCarCard from './LuxuryCarCard';
import MotionSectionWrapper from './MotionSectionWrapper';

interface FeaturedCarsProps {
  cars: Car[];
}

export default function FeaturedCars({ cars }: FeaturedCarsProps) {
  return (
    <MotionSectionWrapper className="relative overflow-hidden bg-black py-20">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-cyan-300/30 to-transparent" />
      <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-4 text-right">
            <h2 className="text-sm font-bold text-cyan-200">سيارات مميزة</h2>
            <h3 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              اختيارات فاخرة جاهزة للطريق
            </h3>
            <p className="text-base text-slate-400">
              سيارات حديثة بتفاصيل واضحة وحجز مباشر عبر واتساب.
            </p>
          </div>
          <Link
            href="/cars"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-cyan-200 transition-colors hover:text-white"
          >
            <span>عرض كافة السيارات المتاحة</span>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>

        {cars.length === 0 ? (
          <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.055] p-8 py-12 text-center backdrop-blur-xl">
            <p className="text-sm text-slate-300">عذراً، لا توجد سيارات متاحة حالياً للتأجير.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {cars.map((car, index) => (
              <LuxuryCarCard key={car.id} car={car} index={index} />
            ))}
          </div>
        )}
      </div>
    </MotionSectionWrapper>
  );
}
