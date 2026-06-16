import { BadgeCheck, Clock, CreditCard, FileText, IdCard, MapPin } from 'lucide-react';
import MotionSectionWrapper from './MotionSectionWrapper';

const documents = [
  { title: 'بطاقة رقم قومي أو جواز سفر', icon: IdCard },
  { title: 'رخصة قيادة سارية', icon: BadgeCheck },
  { title: 'رقم هاتف للتواصل', icon: FileText },
];

const terms = [
  { title: 'عربون أو تأمين حسب السيارة', icon: CreditCard },
  { title: 'اتفاق واضح على مدة التأجير', icon: Clock },
  { title: 'إمكانية تنسيق الاستلام حسب المنطقة', icon: MapPin },
];

export default function RentalRequirements() {
  return (
    <MotionSectionWrapper className="relative overflow-hidden bg-[#030712] py-20 text-white">
      <div className="absolute left-10 top-10 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-3xl space-y-4 text-right">
          <h2 className="text-sm font-bold text-cyan-200">قبل الحجز</h2>
          <h3 className="text-3xl font-extrabold leading-tight sm:text-4xl">الأوراق المطلوبة وشروط التأجير</h3>
          <p className="text-base leading-8 text-slate-400">
            بنوضح لك أهم المتطلبات من البداية عشان الحجز والاستلام يكونوا أسهل وأسرع.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.055] p-6 shadow-2xl shadow-black/25 backdrop-blur-xl">
            <h4 className="mb-5 text-xl font-extrabold text-white">الأوراق المطلوبة</h4>
            <div className="grid gap-3">
              {documents.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-center gap-3 rounded-2xl bg-black/25 p-4">
                    <Icon className="h-5 w-5 shrink-0 text-cyan-200" />
                    <span className="text-sm font-bold text-slate-200">{item.title}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.055] p-6 shadow-2xl shadow-black/25 backdrop-blur-xl">
            <h4 className="mb-5 text-xl font-extrabold text-white">شروط عامة</h4>
            <div className="grid gap-3">
              {terms.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-center gap-3 rounded-2xl bg-black/25 p-4">
                    <Icon className="h-5 w-5 shrink-0 text-cyan-200" />
                    <span className="text-sm font-bold text-slate-200">{item.title}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <p className="mt-6 text-xs leading-6 text-slate-500">
          تختلف قيمة التأمين وبعض التفاصيل حسب نوع السيارة ومدة الحجز. يتم تأكيد التفاصيل النهائية قبل الاستلام.
        </p>
      </div>
    </MotionSectionWrapper>
  );
}
