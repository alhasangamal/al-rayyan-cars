'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Car as CarIcon, Fuel, MessageCircle, Palette, Settings, Users } from 'lucide-react';
import { Car } from '@/types';
import { formatPrice } from '@/lib/format';

interface LuxuryCarCardProps {
  car: Car;
  index?: number;
}

const statusLabel: Record<string, string> = {
  available: 'متاحة الآن',
  rented: 'مؤجرة حالياً',
  maintenance: 'في الصيانة',
};

const statusClass: Record<string, string> = {
  available: 'border-emerald-300/30 bg-emerald-400/10 text-emerald-200',
  rented: 'border-amber-300/30 bg-amber-400/10 text-amber-200',
  maintenance: 'border-slate-300/20 bg-slate-400/10 text-slate-200',
};

function translateTransmission(value: string | null) {
  if (value === 'Automatic') return 'أوتوماتيك';
  if (value === 'Manual') return 'يدوي';
  return value || 'غير محدد';
}

function translateFuel(value: string | null) {
  if (value === 'Petrol') return 'بنزين';
  return value || 'غير محدد';
}

export default function LuxuryCarCard({ car, index = 0 }: LuxuryCarCardProps) {
  const reduceMotion = useReducedMotion();
  const waText = `مرحباً، أريد الاستفسار عن تأجير سيارة ${car.car_name} ${car.car_model || ''} موديل ${car.model_year || ''}`;
  const waUrl = `https://wa.me/201033257024?text=${encodeURIComponent(waText)}`;

  return (
    <motion.article
      className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.055] text-right shadow-2xl shadow-black/30 backdrop-blur-xl"
      initial={reduceMotion ? false : { opacity: 0, y: 32 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.65, delay: Math.min(index * 0.08, 0.3), ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduceMotion ? undefined : { y: -8 }}
    >
      <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className="absolute -top-24 left-10 h-56 w-56 rounded-full bg-cyan-400/20 blur-3xl" />
      </div>

      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950/40">
        <div className="absolute inset-x-8 bottom-4 h-14 rounded-full bg-cyan-400/20 blur-2xl" />
        {car.image_url ? (
          <Image
            src={car.image_url}
            alt={`${car.car_name} ${car.car_model || ''}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-contain p-6 transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-cyan-100/70">
            <CarIcon className="h-14 w-14" />
          </div>
        )}
        <span className={`absolute right-4 top-4 rounded-full border px-3 py-1 text-xs font-bold backdrop-blur ${statusClass[car.status] || statusClass.maintenance}`}>
          {statusLabel[car.status] || car.status}
        </span>
      </div>

      <div className="relative space-y-5 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-extrabold text-white transition-colors group-hover:text-cyan-100">{car.car_name}</h3>
            <p className="mt-1 text-sm font-medium text-slate-400">
              {car.car_model} · {car.model_year}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/20 px-3 py-2 text-left">
            <p className="text-lg font-extrabold text-cyan-200">{formatPrice(car.daily_rental_price)}</p>
            <p className="text-[11px] font-semibold text-slate-400">جنيه / يوم</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-300">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/7 px-3 py-2">
            <Palette className="h-3.5 w-3.5 text-cyan-200" />
            {car.color || 'غير محدد'}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/7 px-3 py-2">
            <Settings className="h-3.5 w-3.5 text-cyan-200" />
            {translateTransmission(car.transmission)}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/7 px-3 py-2">
            <Users className="h-3.5 w-3.5 text-cyan-200" />
            {car.seats} مقاعد
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/7 px-3 py-2">
            <Fuel className="h-3.5 w-3.5 text-cyan-200" />
            {translateFuel(car.fuel_type)}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <Link
            href={`/cars/${car.id}`}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-bold text-white transition hover:border-cyan-300/40 hover:bg-cyan-300/10"
          >
            التفاصيل
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-400 px-4 py-3 text-sm font-extrabold text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:bg-cyan-300 hover:shadow-[0_0_34px_rgba(34,211,238,0.36)]"
          >
            <MessageCircle className="h-4 w-4" />
            واتساب
          </a>
        </div>
      </div>
    </motion.article>
  );
}
