import { Award, Clock, Shield, Users } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'من نحن | الريان كار',
  description: 'تعرف على الريان كار وخدمات تأجير السيارات داخل مصر بثقة وراحة.',
};

export default function AboutPage() {
  const stats = [
    { label: 'عميل سعيد', value: '+5,000' },
    { label: 'سيارة حديثة', value: '+50' },
    { label: 'سنة خبرة في مصر', value: '+10' },
    { label: 'ساعة خدمة عملاء', value: '24/7' },
  ];

  const values = [
    {
      title: 'المصداقية والأمان',
      description: 'أسعار واضحة، عقود مفهومة، وسيارات يتم فحصها بعناية قبل كل تسليم.',
      icon: Shield,
    },
    {
      title: 'التركيز على العميل',
      description: 'نساعدك تختار السيارة المناسبة ونوفر دعماً سريعاً قبل وأثناء فترة التأجير.',
      icon: Users,
    },
    {
      title: 'الالتزام والسرعة',
      description: 'إجراءات مختصرة، حجز مباشر، وتسليم منظم يحترم وقتك ومواعيدك.',
      icon: Clock,
    },
    {
      title: 'جودة عالية',
      description: 'أسطول متنوع من السيارات الحديثة المناسبة للتنقل اليومي والسفر والعمل.',
      icon: Award,
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-right text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_14%,rgba(34,211,238,0.16),transparent_32%),radial-gradient(circle_at_80%_42%,rgba(37,99,235,0.12),transparent_36%),#020617]" />

      <section className="relative z-10 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <span className="inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-bold text-cyan-100 backdrop-blur">
              عن الريان كار
            </span>
            <h1 className="text-4xl font-extrabold leading-tight sm:text-6xl">
              تأجير سيارات بثقة وراحة
            </h1>
            <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              الريان كار مكتب تأجير سيارات داخل مصر يقدم تجربة حجز واضحة وسريعة، مع سيارات حديثة وخدمة متابعة موثوقة عبر واتساب.
            </p>
          </div>
        </div>
      </section>

      <section className="relative z-10 pb-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.055] p-7 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-9">
              <h2 className="text-2xl font-extrabold text-white">قصتنا ورؤيتنا</h2>
              <div className="mt-6 space-y-5 text-sm leading-8 text-slate-300 sm:text-base">
                <p>
                  تأسست الريان كار برؤية بسيطة: أن يكون تأجير السيارة تجربة مريحة وواضحة من أول رسالة وحتى استلام السيارة.
                </p>
                <p>
                  نركز على جودة السيارات، وضوح الأسعار، وسرعة التواصل، لأن العميل يحتاج خدمة عملية تشعره بالاطمئنان قبل أي مشوار.
                </p>
                <p>
                  سواء كنت تحتاج سيارة اقتصادية للمدينة أو سيارة أكبر للسفر والعائلة، نساعدك تختار الأنسب بأقل إجراءات ممكنة.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-[1.5rem] border border-white/10 bg-black/25 p-5 shadow-xl shadow-black/20 backdrop-blur">
                  <p className="text-3xl font-extrabold text-cyan-200">{stat.value}</p>
                  <p className="mt-2 text-xs font-bold text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 lg:col-span-5">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="rounded-[1.5rem] border border-white/10 bg-white/[0.055] p-5 shadow-xl shadow-black/20 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-cyan-300/[0.07]">
                  <div className="mb-4 inline-flex rounded-2xl bg-cyan-300/10 p-3 text-cyan-100">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-extrabold text-white">{value.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/10 py-16">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <h3 className="text-3xl font-extrabold text-white">جاهز تختار سيارتك؟</h3>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400">
            تصفح السيارات المتاحة واحجز مباشرة عبر واتساب بخطوة واحدة.
          </p>
          <Link
            href="/cars"
            className="mt-7 inline-flex rounded-full bg-cyan-400 px-7 py-3 text-sm font-extrabold text-slate-950 shadow-[0_0_34px_rgba(34,211,238,0.32)] transition hover:-translate-y-1 hover:bg-cyan-300"
          >
            شاهد السيارات المتاحة الآن
          </Link>
        </div>
      </section>
    </div>
  );
}
