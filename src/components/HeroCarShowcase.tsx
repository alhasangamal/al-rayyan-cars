'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import FloatingCarSpecs, { FloatingSpec } from './FloatingCarSpecs';
import { Car } from '@/types';

interface HeroCarShowcaseProps {
  cars: Car[];
}

const statusLabel: Record<string, string> = {
  available: 'متاحة الآن',
  rented: 'محجوزة حالياً',
  maintenance: 'في الصيانة',
};

function translateTransmission(value: string | null) {
  if (value === 'Automatic') return 'أوتوماتيك';
  if (value === 'Manual') return 'يدوي';
  return value || 'غير محدد';
}

function getHeroCars(cars: Car[]) {
  return cars
    .filter((car) => Boolean(car.image_url))
    .map((car) => ({
      id: car.id,
      src: car.image_url as string,
      alt: `${car.car_name} ${car.car_model || ''} ${car.color || ''}`,
      name: car.car_name,
      model: car.car_model || String(car.model_year || ''),
      specs: [
        { label: statusLabel[car.status] || car.status, type: 'status' },
        { label: 'تأجير يومي وشهري', type: 'rental' },
        { label: translateTransmission(car.transmission), type: 'transmission' },
        { label: `${car.seats || 5} مقاعد`, type: 'seats' },
      ] satisfies FloatingSpec[],
    }));
}

export default function HeroCarShowcase({ cars }: HeroCarShowcaseProps) {
  const reduceMotion = useReducedMotion();
  const heroCars = getHeroCars(cars);
  const [activeIndex, setActiveIndex] = useState(0);
  const safeActiveIndex = heroCars.length > 0 ? activeIndex % heroCars.length : 0;
  const activeCar = heroCars[safeActiveIndex];

  useEffect(() => {
    if (heroCars.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroCars.length);
    }, reduceMotion ? 7000 : 5200);

    return () => window.clearInterval(timer);
  }, [heroCars.length, reduceMotion]);

  if (!activeCar) {
    return null;
  }

  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-x-8 bottom-12 h-24 rounded-full bg-cyan-400/25 blur-3xl sm:bottom-16" />
      <div className="absolute inset-x-12 bottom-16 h-10 rounded-full bg-black/80 blur-xl sm:bottom-24" />
      <div className="absolute left-1/2 top-1/2 h-[76%] w-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/10 bg-cyan-300/[0.03]" />
      <motion.div
        className="absolute left-1/2 top-1/2 h-[58%] w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/10 blur-3xl"
        animate={reduceMotion ? undefined : { opacity: [0.28, 0.48, 0.28], scale: [1, 1.08, 1] }}
        transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <FloatingCarSpecs specs={activeCar.specs} />

      <div className="absolute inset-0 z-10">
        <motion.div
          key={activeCar.src}
          className="absolute inset-0"
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.985 }}
          animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
          transition={{ duration: reduceMotion ? 0.2 : 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{ pointerEvents: 'none' }}
        >
          <Image
            src={activeCar.src}
            alt={activeCar.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-contain drop-shadow-[0_42px_70px_rgba(0,0,0,0.75)]"
          />
        </motion.div>
        <div className="hidden">
          {heroCars.map((car) => (
            <Image key={car.id} src={car.src} alt="" width={1} height={1} priority={false} />
          ))}
        </div>
      </div>

      <motion.div
        key={`${activeCar.name}-${activeCar.model}`}
        className="pointer-events-none absolute inset-x-0 bottom-8 z-40 mx-auto w-fit rounded-full border border-cyan-200/20 bg-black/35 px-5 py-2 text-center text-xs font-extrabold text-white shadow-[0_0_32px_rgba(34,211,238,0.18)] backdrop-blur-xl sm:bottom-12 sm:text-sm"
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="text-cyan-100">{activeCar.name}</span>
        <span className="mx-2 text-slate-500">/</span>
        <span className="text-slate-200">{activeCar.model}</span>
      </motion.div>

      <div className="absolute bottom-2 left-1/2 z-50 flex -translate-x-1/2 gap-2 sm:bottom-5">
        {heroCars.map((car, index) => (
          <button
            key={car.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            onPointerDown={(event) => {
              event.preventDefault();
              setActiveIndex(index);
            }}
            aria-label={`عرض ${car.name}`}
            className="group flex h-7 w-9 items-center justify-center rounded-full"
          >
            <span
              className={`h-1.5 rounded-full transition-all duration-500 ${
                safeActiveIndex === index ? 'w-8 bg-cyan-200' : 'w-3 bg-white/25 group-hover:bg-white/50'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
