'use client';

import { useActionState } from 'react';
import { submitContactForm } from '@/app/actions';
import { AlertCircle, CheckCircle, Loader2, Mail, MapPin, MessageSquare, Phone, Send } from 'lucide-react';

export default function ContactPage() {
  const [state, formAction, isPending] = useActionState(submitContactForm, null);
  const officeAddress = 'شارع التسعين، التجمع الخامس، القاهرة، مصر';
  const mapQuery = encodeURIComponent(officeAddress);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

  const contactInfo = [
    {
      title: 'اتصل بنا هاتفياً',
      description: 'نحن متاحون للرد على اتصالاتكم واستفساراتكم.',
      value: '01033257024',
      href: 'tel:+201033257024',
      icon: Phone,
    },
    {
      title: 'تواصل مباشر عبر واتساب',
      description: 'راسلنا مباشرة لحجز سريع واستفسار فوري.',
      value: '01033257024',
      href: 'https://wa.me/201033257024?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D8%AA%D8%A3%D8%AC%D9%8A%D8%B1%20%D8%B3%D9%8A%D8%A7%D8%B1%D8%A9',
      icon: MessageSquare,
    },
    {
      title: 'البريد الإلكتروني',
      description: 'راسلنا لأي شراكات عمل أو استفسارات مؤسسية.',
      value: 'info@alrayyan-cars.com',
      href: 'mailto:info@alrayyan-cars.com',
      icon: Mail,
    },
    {
      title: 'عنوان المكتب الرئيسي',
      description: 'شرفنا بزيارتك في فرعنا الرئيسي بالقاهرة.',
      value: 'شارع التسعين، التجمع الخامس، القاهرة، مصر',
      href: 'https://maps.google.com',
      icon: MapPin,
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-right text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(34,211,238,0.15),transparent_30%),radial-gradient(circle_at_82%_48%,rgba(37,99,235,0.12),transparent_36%),#020617]" />

      <section className="relative z-10 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-6">
            <span className="inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-bold text-cyan-100 backdrop-blur">
              تواصل معنا
            </span>
            <h1 className="text-4xl font-extrabold leading-tight sm:text-6xl">جاهز تستأجر سيارتك؟</h1>
            <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              ارسل لنا تفاصيل طلبك، أو تواصل مباشرة عبر واتساب للحجز والاستفسار عن السيارات المتاحة.
            </p>
          </div>
        </div>
      </section>

      <section className="relative z-10 pb-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-5">
            {contactInfo.map((info) => {
              const Icon = info.icon;
              return (
                <a
                  key={info.title}
                  href={info.href}
                  target={info.href.startsWith('http') ? '_blank' : undefined}
                  rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group flex gap-4 rounded-[1.5rem] border border-white/10 bg-white/[0.055] p-5 shadow-xl shadow-black/20 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-300/30 hover:bg-cyan-300/[0.07]"
                >
                  <div className="h-fit shrink-0 rounded-2xl bg-cyan-300/10 p-3 text-cyan-100 transition group-hover:bg-cyan-300/15">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-extrabold text-white">{info.title}</h3>
                    <p className="text-xs font-medium leading-6 text-slate-400">{info.description}</p>
                    <p className="pt-1 text-sm font-bold text-cyan-100">{info.value}</p>
                  </div>
                </a>
              );
            })}
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.055] p-6 shadow-2xl shadow-black/30 backdrop-blur-xl sm:p-10 lg:col-span-7">
            <h2 className="text-2xl font-extrabold text-white">أرسل لنا رسالة مباشرة</h2>
            <p className="mb-8 mt-3 text-sm leading-7 text-slate-400">
              اكتب بياناتك وسنتواصل معك هاتفياً أو عبر واتساب خلال أقرب وقت.
            </p>

            <form action={formAction} className="space-y-6">
              <div className="space-y-2">
                <label htmlFor="name" className="block text-sm font-bold text-slate-200">
                  الاسم الكامل <span className="text-cyan-200">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="مثال: أحمد محمد علي"
                  className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-300/50 focus:bg-black/35"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="phone" className="block text-sm font-bold text-slate-200">
                  رقم الهاتف <span className="text-cyan-200">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  placeholder="مثال: 01000000000"
                  className="w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-right text-sm text-white placeholder-slate-500 outline-none transition [direction:ltr] focus:border-cyan-300/50 focus:bg-black/35"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="block text-sm font-bold text-slate-200">
                  نص الرسالة أو استفسار الحجز <span className="text-cyan-200">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="اكتب رسالتك أو استفسارك عن تأجير السيارات هنا..."
                  className="w-full resize-none rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-cyan-300/50 focus:bg-black/35"
                />
              </div>

              {state && !state.success && (
                <div className="flex items-center gap-2 rounded-2xl border border-rose-300/20 bg-rose-400/10 p-4 text-sm text-rose-100">
                  <AlertCircle className="h-5 w-5 shrink-0" />
                  <span>{state.error}</span>
                </div>
              )}

              {state && state.success && (
                <div className="space-y-3 rounded-2xl border border-emerald-300/20 bg-emerald-400/10 p-4 text-sm text-emerald-100">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 shrink-0" />
                    <span>{state.message}</span>
                  </div>
                  {state.whatsappUrl && (
                    <a
                      href={state.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex rounded-full bg-emerald-300 px-4 py-2 text-xs font-extrabold text-emerald-950 transition hover:bg-emerald-200"
                    >
                      إرسال نفس الطلب عبر واتساب
                    </a>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={isPending}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-cyan-400 px-6 py-3.5 text-base font-extrabold text-slate-950 shadow-[0_0_34px_rgba(34,211,238,0.32)] transition hover:-translate-y-1 hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPending ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>جاري إرسال الرسالة...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5 shrink-0" />
                    <span>إرسال الرسالة</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="relative z-10 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.055] shadow-2xl shadow-black/30 backdrop-blur-xl">
            <div className="flex flex-col gap-4 border-b border-white/10 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <div>
                <h2 className="text-2xl font-extrabold text-white">موقع المكتب على الخريطة</h2>
                <p className="mt-2 text-sm leading-7 text-slate-400">{officeAddress}</p>
              </div>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center justify-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-5 py-3 text-sm font-extrabold text-cyan-100 transition hover:-translate-y-1 hover:bg-cyan-300/15"
              >
                <MapPin className="h-4 w-4" />
                فتح في Google Maps
              </a>
            </div>

            <div className="relative h-[360px] bg-slate-950 sm:h-[430px]">
              <iframe
                title="موقع مكتب الريان كار على خريطة Google"
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                className="h-full w-full border-0 grayscale invert-[0.9] contrast-125"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-cyan-300/10" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
