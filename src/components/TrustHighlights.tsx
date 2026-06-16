import { ClipboardCheck, Eye, Headphones, ShieldCheck } from 'lucide-react';

const highlights = [
  { title: 'بدون رسوم مخفية', description: 'كل التفاصيل واضحة قبل الحجز.', icon: Eye },
  { title: 'سيارات مفحوصة', description: 'متابعة دورية ونظافة قبل التسليم.', icon: ShieldCheck },
  { title: 'حجز عبر واتساب', description: 'تواصل سريع وتأكيد مباشر.', icon: Headphones },
  { title: 'إجراءات سهلة', description: 'خطوات بسيطة لاستلام السيارة.', icon: ClipboardCheck },
];

export default function TrustHighlights() {
  return (
    <section className="relative overflow-hidden bg-black py-10 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        {highlights.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="rounded-[1.5rem] border border-white/10 bg-white/[0.055] p-5 text-right shadow-xl shadow-black/20 backdrop-blur-xl">
              <div className="mb-4 inline-flex rounded-2xl bg-cyan-300/10 p-3 text-cyan-100">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-extrabold text-white">{item.title}</h3>
              <p className="mt-2 text-xs leading-6 text-slate-400">{item.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
