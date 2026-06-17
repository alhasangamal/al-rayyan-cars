import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Users,
  Settings,
  Fuel,
  Calendar,
  Palette,
  Compass,
  ArrowRight,
  MessageSquare,
} from 'lucide-react';
import { getCarById, getAllCars } from '@/lib/cars';
import { formatPrice } from '@/lib/format';
import ImageCarousel from '@/components/ImageCarousel';
import StickyBookingBar from '@/components/StickyBookingBar';
import LuxuryCarCard from '@/components/LuxuryCarCard';

interface CarDetailsPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: CarDetailsPageProps) {
  const { id } = await params;
  const car = await getCarById(Number(id));
  if (!car) {
    return {
      title: 'السيارة غير موجودة | الريان كار',
    };
  }
  return {
    title: `تأجير ${car.car_name} ${car.car_model || ''} | الريان كار`,
    description: `تفاصيل ومواصفات سيارة ${car.car_name} موديل ${car.model_year}. احجزها الآن في مصر بأفضل أسعار الإيجار اليومي والشهري.`,
  };
}

export default async function CarDetailsPage({ params }: CarDetailsPageProps) {
  const { id } = await params;
  const car = await getCarById(Number(id));

  if (!car) {
    notFound();
  }

  const allCars = await getAllCars();
  // Get up to 3 related cars (same brand or close price, exclude current)
  const relatedCars = allCars
    .filter(c => c.id !== car.id)
    .sort((a, b) => Math.abs(a.daily_rental_price - car.daily_rental_price) - Math.abs(b.daily_rental_price - car.daily_rental_price))
    .slice(0, 3);

  // Construct WhatsApp Booking URL
  const waNumber = '201033257024';
  const waText = `مرحباً، أريد الاستفسار عن تأجير سيارة ${car.car_name} ${car.car_model || ''} موديل ${car.model_year || ''}`;
  const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(waText)}`;

  // Status mapping
  const statusLabel: Record<string, string> = {
    available: 'متاح للتأجير الفوري',
    rented: 'مؤجرة حالياً',
    maintenance: 'في الصيانة حالياً',
  };

  const statusBg: Record<string, string> = {
    available: 'border-emerald-300/30 bg-emerald-400/10 text-emerald-200',
    rented: 'border-amber-300/30 bg-amber-400/10 text-amber-200',
    maintenance: 'border-slate-300/20 bg-slate-400/10 text-slate-200',
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-black py-12 text-white sm:py-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_16%,rgba(34,211,238,0.14),transparent_30%),radial-gradient(circle_at_78%_42%,rgba(37,99,235,0.12),transparent_34%),#020617]" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            href="/cars"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-slate-200 backdrop-blur transition hover:border-cyan-300/40 hover:bg-cyan-300/10 hover:text-white"
          >
            <ArrowRight className="h-4 w-4" />
            <span>العودة لقائمة السيارات</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950/40 shadow-2xl shadow-black/40">
              <div className="absolute inset-x-10 bottom-8 h-20 rounded-full bg-cyan-400/20 blur-3xl" />
              <ImageCarousel 
                images={[car.image_url, car.image_url]} 
                altText={`${car.car_name} ${car.car_model}`} 
              />
            </div>

            {car.notes && (
              <div className="space-y-4 rounded-[1.75rem] border border-white/10 bg-white/[0.055] p-7 text-right shadow-2xl shadow-black/25 backdrop-blur-xl">
                <h2 className="border-b border-white/10 pb-3 text-lg font-bold text-white">
                  ملاحظات ومميزات إضافية
                </h2>
                <p className="text-sm leading-8 text-slate-300">
                  {car.notes}
                </p>
              </div>
            )}
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-6 rounded-[2rem] border border-white/10 bg-white/[0.055] p-6 text-right shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-8">
              <div>
                <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold border ${statusBg[car.status] || 'bg-slate-50 text-slate-700 border-slate-200'} mb-3`}>
                  {statusLabel[car.status] || car.status}
                </span>
                <h1 className="text-3xl font-extrabold text-white">{car.car_name}</h1>
                <p className="mt-2 text-sm font-semibold text-slate-400">الفئة: {car.car_model}</p>
              </div>

              <div className="space-y-3 border-y border-white/10 py-4">
                <h3 className="text-sm font-bold text-slate-400">باقات الأسعار المتاحة</h3>
                
                <div className="flex items-center justify-between rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-4">
                  <span className="text-xs font-bold text-cyan-100">الإيجار اليومي</span>
                  <div className="text-left">
                    <span className="text-xl font-black text-cyan-100">{formatPrice(car.daily_rental_price)}</span>
                    <span className="text-xs font-bold text-slate-300"> جنيه / يوم</span>
                  </div>
                </div>

                {car.weekly_rental_price && (
                  <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 p-3 text-sm">
                    <span className="font-medium text-slate-300">الإيجار الأسبوعي</span>
                    <div className="text-left font-bold text-white">
                      <span>{formatPrice(car.weekly_rental_price)}</span>
                      <span className="text-xs font-semibold text-slate-400"> جنيه</span>
                    </div>
                  </div>
                )}

                {car.monthly_rental_price && (
                  <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 p-3 text-sm">
                    <span className="font-medium text-slate-300">الإيجار الشهري</span>
                    <div className="text-left font-bold text-white">
                      <span>{formatPrice(car.monthly_rental_price)}</span>
                      <span className="text-xs font-semibold text-slate-400"> جنيه</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-400">المواصفات الأساسية</h3>
                
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="flex flex-col gap-1 rounded-2xl border border-white/10 bg-white/5 p-3">
                    <span className="text-slate-400 font-medium">سنة الصنع</span>
                    <span className="flex items-center justify-end gap-1.5 font-bold text-white">
                      <span>{car.model_year}</span>
                      <Calendar className="h-3.5 w-3.5 text-cyan-200" />
                    </span>
                  </div>

                  <div className="flex flex-col gap-1 rounded-2xl border border-white/10 bg-white/5 p-3">
                    <span className="text-slate-400 font-medium">نوع الناقل</span>
                    <span className="flex items-center justify-end gap-1.5 font-bold text-white">
                      <span>{car.transmission === 'Automatic' ? 'أوتوماتيك' : 'يدوي'}</span>
                      <Settings className="h-3.5 w-3.5 text-cyan-200" />
                    </span>
                  </div>

                  <div className="flex flex-col gap-1 rounded-2xl border border-white/10 bg-white/5 p-3">
                    <span className="text-slate-400 font-medium">نوع الوقود</span>
                    <span className="flex items-center justify-end gap-1.5 font-bold text-white">
                      <span>{car.fuel_type === 'Petrol' ? 'بنزين' : car.fuel_type}</span>
                      <Fuel className="h-3.5 w-3.5 text-cyan-200" />
                    </span>
                  </div>

                  <div className="flex flex-col gap-1 rounded-2xl border border-white/10 bg-white/5 p-3">
                    <span className="text-slate-400 font-medium">سعة المحرك</span>
                    <span className="flex items-center justify-end gap-1.5 font-bold text-white">
                      <span>{car.engine_cc ? `${car.engine_cc} CC` : 'غير محدد'}</span>
                      <Compass className="h-3.5 w-3.5 text-cyan-200" />
                    </span>
                  </div>

                  <div className="flex flex-col gap-1 rounded-2xl border border-white/10 bg-white/5 p-3">
                    <span className="text-slate-400 font-medium">عدد المقاعد</span>
                    <span className="flex items-center justify-end gap-1.5 font-bold text-white">
                      <span>{car.seats} مقاعد</span>
                      <Users className="h-3.5 w-3.5 text-cyan-200" />
                    </span>
                  </div>

                  <div className="flex flex-col gap-1 rounded-2xl border border-white/10 bg-white/5 p-3">
                    <span className="text-slate-400 font-medium">اللون</span>
                    <span className="flex items-center justify-end gap-1.5 font-bold text-white">
                      <span>{car.color || 'غير محدد'}</span>
                      <Palette className="h-3.5 w-3.5 text-cyan-200" />
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-cyan-400 py-3.5 text-base font-extrabold text-slate-950 shadow-[0_0_34px_rgba(34,211,238,0.32)] transition hover:-translate-y-1 hover:bg-cyan-300"
                >
                  <MessageSquare className="h-5 w-5" />
                  <span>احجز عبر واتساب الآن</span>
                </a>
              </div>
              
            </div>
          </div>
        </div>

        {relatedCars.length > 0 && (
          <div className="mt-20 space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-extrabold text-white sm:text-3xl">سيارات قد تعجبك</h2>
              <Link href="/cars" className="text-sm font-bold text-cyan-300 hover:text-cyan-200">
                عرض كل السيارات
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {relatedCars.map((relatedCar, index) => (
                <LuxuryCarCard key={relatedCar.id} car={relatedCar} index={index} />
              ))}
            </div>
          </div>
        )}

      </div>
      
      <StickyBookingBar 
        carName={car.car_name} 
        pricePerDay={car.daily_rental_price} 
        whatsappUrl={waUrl} 
      />
    </div>
  );
}
