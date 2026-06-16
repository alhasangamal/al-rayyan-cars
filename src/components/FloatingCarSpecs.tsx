'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { CalendarClock, CheckCircle2, Gauge, Users, WalletCards } from 'lucide-react';

export interface FloatingSpec {
  label: string;
  type: 'status' | 'rental' | 'transmission' | 'seats' | 'price';
}

interface FloatingCarSpecsProps {
  specs: FloatingSpec[];
}

const iconMap = {
  status: CheckCircle2,
  rental: CalendarClock,
  transmission: Gauge,
  seats: Users,
  price: WalletCards,
};

const positions = [
  'right-3 top-10 md:right-10 md:top-16',
  'left-3 top-16 md:left-12 md:top-24',
  'right-2 bottom-24 md:right-16 md:bottom-32',
  'left-4 bottom-24 md:left-24 md:bottom-28',
  'left-1/2 top-0 -translate-x-1/2 md:top-5',
];

export default function FloatingCarSpecs({ specs }: FloatingCarSpecsProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 z-30 hidden sm:block">
      {specs.map((spec, index) => {
        const Icon = iconMap[spec.type];
        return (
          <motion.div
            key={spec.type}
            className={`absolute ${positions[index]}`}
            initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.98 }}
            animate={
              reduceMotion
                ? { opacity: 1 }
                : {
                    opacity: 1,
                    y: [0, index % 2 === 0 ? -4 : 4, 0],
                    scale: 1,
                  }
            }
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
            transition={{
              opacity: { duration: 0.28 },
              scale: { duration: 0.28 },
              y: { duration: 5 + index * 0.18, repeat: Infinity, ease: 'easeInOut' },
            }}
          >
            <div className="flex items-center gap-2 rounded-full border border-cyan-200/20 bg-black/35 px-3.5 py-2 text-xs font-bold text-white shadow-[0_0_28px_rgba(34,211,238,0.16)] backdrop-blur-xl md:text-sm">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-cyan-300/15 text-cyan-100">
                <Icon className="h-4 w-4" />
              </span>
              {spec.label}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
