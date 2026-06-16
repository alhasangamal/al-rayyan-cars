import CarsCatalog from '@/components/CarsCatalog';
import RentalRequirements from '@/components/RentalRequirements';
import { getAllCars } from '@/lib/cars';

export const metadata = {
  title: 'أسطول السيارات | الريان كار',
  description: 'تصفح أسطول الريان كار، قارن بين السيارات المتاحة والمحجوزة، واحجز السيارة المناسبة عبر واتساب.',
};

export default async function CarsPage() {
  const cars = await getAllCars();

  return (
    <div className="relative min-h-screen overflow-hidden bg-black py-14 text-right text-white sm:py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(34,211,238,0.16),transparent_30%),radial-gradient(circle_at_84%_44%,rgba(37,99,235,0.13),transparent_34%),#020617]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-cyan-300/35 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl space-y-5">
          <span className="inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-bold text-cyan-100 backdrop-blur">
            أسطول الريان كار
          </span>
          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
            اختار سيارتك بثقة
          </h1>
          <p className="text-base leading-8 text-slate-300">
            قارن بين السيارات، فلتر حسب الحالة أو النوع، واحجز المتاح مباشرة عبر واتساب.
          </p>
        </div>

        <CarsCatalog cars={cars} />
      </div>
      <div className="relative z-10 mt-20">
        <RentalRequirements />
      </div>
    </div>
  );
}
