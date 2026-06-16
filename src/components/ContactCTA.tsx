import { MessageCircle, Phone } from 'lucide-react';
import MotionSectionWrapper from './MotionSectionWrapper';

const whatsappText = encodeURIComponent('مرحباً، جاهز لاستئجار سيارة وأريد معرفة المتاح اليوم');

export default function ContactCTA() {
  return (
    <MotionSectionWrapper className="relative overflow-hidden bg-black py-20 text-white sm:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(34,211,238,0.2),transparent_36%)]" />
      <div className="absolute inset-x-8 top-8 h-px bg-gradient-to-l from-transparent via-cyan-300/35 to-transparent" />

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.055] px-6 py-12 shadow-2xl shadow-black/30 backdrop-blur-xl sm:px-10">
          <h2 className="text-3xl font-extrabold leading-tight sm:text-5xl">
            جاهز تستأجر سيارتك؟
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300">
            اختر السيارة المناسبة واترك لنا تفاصيل الاستلام. فريقنا جاهز يرد عليك بسرعة.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={`https://wa.me/201033257024?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-[0_0_36px_rgba(34,211,238,0.32)] transition hover:-translate-y-1 hover:bg-cyan-300 hover:shadow-[0_0_48px_rgba(34,211,238,0.5)]"
            >
              <MessageCircle className="h-4 w-4" />
              تواصل واتساب
            </a>
            <a
              href="tel:+201033257024"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-3.5 text-sm font-extrabold text-white backdrop-blur transition hover:-translate-y-1 hover:border-cyan-300/45 hover:bg-cyan-300/10"
            >
              <Phone className="h-4 w-4 text-cyan-200" />
              اتصل الآن
            </a>
          </div>
        </div>
      </div>
    </MotionSectionWrapper>
  );
}
