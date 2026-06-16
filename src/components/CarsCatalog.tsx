'use client';

import { useMemo, useState } from 'react';
import { Car as CarIcon, Search, SlidersHorizontal } from 'lucide-react';
import { Car } from '@/types';
import LuxuryCarCard from './LuxuryCarCard';

interface CarsCatalogProps {
  cars: Car[];
}

type StatusFilter = 'all' | 'available' | 'rented' | 'maintenance';
type SortOption = 'price-asc' | 'price-desc' | 'year-desc';

const statusOptions: { value: StatusFilter; label: string }[] = [
  { value: 'all', label: 'كل السيارات' },
  { value: 'available', label: 'المتاحة' },
  { value: 'rented', label: 'المحجوزة' },
  { value: 'maintenance', label: 'الصيانة' },
];

function getBodyTypes(cars: Car[]) {
  return Array.from(new Set(cars.map((car) => car.body_type).filter(Boolean))).sort() as string[];
}

export default function CarsCatalog({ cars }: CarsCatalogProps) {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<StatusFilter>('all');
  const [bodyType, setBodyType] = useState('all');
  const [sort, setSort] = useState<SortOption>('price-asc');
  const bodyTypes = useMemo(() => getBodyTypes(cars), [cars]);

  const filteredCars = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return cars
      .filter((car) => {
        const matchesSearch = normalizedSearch
          ? `${car.car_name} ${car.car_model || ''} ${car.color || ''} ${car.model_year || ''}`.toLowerCase().includes(normalizedSearch)
          : true;
        const matchesStatus = status === 'all' || car.status === status;
        const matchesBodyType = bodyType === 'all' || car.body_type === bodyType;

        return matchesSearch && matchesStatus && matchesBodyType;
      })
      .sort((a, b) => {
        if (sort === 'price-desc') return b.daily_rental_price - a.daily_rental_price;
        if (sort === 'year-desc') return Number(b.model_year || 0) - Number(a.model_year || 0);
        return a.daily_rental_price - b.daily_rental_price;
      });
  }, [bodyType, cars, search, sort, status]);

  return (
    <div className="space-y-8">
      <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.055] p-4 shadow-2xl shadow-black/25 backdrop-blur-xl sm:p-5">
        <div className="mb-4 flex items-center gap-2 text-sm font-extrabold text-cyan-100">
          <SlidersHorizontal className="h-4 w-4" />
          <span>تصفية السيارات</span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-[1.35fr_1fr_1fr_1fr]">
          <label className="relative block">
            <Search className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="ابحث باسم السيارة أو الموديل..."
              className="h-12 w-full rounded-2xl border border-white/10 bg-black/25 px-11 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-300/50"
            />
          </label>

          <select
            value={status}
            onChange={(event) => setStatus(event.target.value as StatusFilter)}
            className="h-12 rounded-2xl border border-white/10 bg-black/25 px-4 text-sm font-bold text-white outline-none transition focus:border-cyan-300/50"
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value} className="bg-slate-950">
                {option.label}
              </option>
            ))}
          </select>

          <select
            value={bodyType}
            onChange={(event) => setBodyType(event.target.value)}
            className="h-12 rounded-2xl border border-white/10 bg-black/25 px-4 text-sm font-bold text-white outline-none transition focus:border-cyan-300/50"
          >
            <option value="all" className="bg-slate-950">كل الأنواع</option>
            {bodyTypes.map((type) => (
              <option key={type} value={type} className="bg-slate-950">
                {type}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as SortOption)}
            className="h-12 rounded-2xl border border-white/10 bg-black/25 px-4 text-sm font-bold text-white outline-none transition focus:border-cyan-300/50"
          >
            <option value="price-asc" className="bg-slate-950">الأقل سعراً</option>
            <option value="price-desc" className="bg-slate-950">الأعلى سعراً</option>
            <option value="year-desc" className="bg-slate-950">الأحدث موديل</option>
          </select>
        </div>
      </div>

      {filteredCars.length === 0 ? (
        <div className="mx-auto flex max-w-md flex-col items-center justify-center space-y-4 rounded-[1.75rem] border border-white/10 bg-white/[0.055] p-8 py-16 text-center shadow-2xl shadow-black/30 backdrop-blur-xl">
          <div className="rounded-full bg-cyan-300/10 p-4 text-cyan-100">
            <CarIcon className="h-12 w-12" />
          </div>
          <h2 className="text-lg font-bold text-white">لا توجد نتائج مطابقة</h2>
          <p className="text-sm leading-7 text-slate-400">جرّب تغيير البحث أو الفلاتر لعرض سيارات أخرى.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredCars.map((car, index) => (
            <LuxuryCarCard key={car.id} car={car} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}
