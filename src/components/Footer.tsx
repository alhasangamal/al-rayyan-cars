import Image from 'next/image';
import Link from 'next/link';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-black text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-3">
              <span className="relative h-24 w-56 overflow-hidden rounded-2xl">
                <Image
                  src="/logo-cropped.png"
                  alt="شعار الريان كار"
                  fill
                  sizes="224px"
                  className="object-contain object-center"
                />
              </span>
              <span className="leading-tight">
                <span className="block text-xl font-extrabold text-white">الريان كار</span>
                <span className="block text-sm font-bold text-cyan-200">تأجير سيارات بثقة وراحة</span>
              </span>
            </div>
            <p className="max-w-sm text-sm leading-7 text-slate-400">
              الريان كار تقدم لك تجربة تأجير سيارات حديثة داخل مصر، بحجز سريع، وأسعار واضحة، وخدمة موثوقة تضمن لك الراحة والاطمئنان في كل رحلة.            </p>
          </div>

          <div>
            <h3 className="mb-4 border-r-2 border-cyan-300 pr-2 text-sm font-bold text-white">روابط سريعة</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="transition-colors hover:text-white">الرئيسية</Link></li>
              <li><Link href="/cars" className="transition-colors hover:text-white">السيارات المتاحة</Link></li>
              <li><Link href="/about" className="transition-colors hover:text-white">من نحن</Link></li>
              <li><Link href="/contact" className="transition-colors hover:text-white">اتصل بنا</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 border-r-2 border-cyan-300 pr-2 text-sm font-bold text-white">معلومات الاتصال</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-cyan-200" />
                <a href="tel:+201033257024" className="transition-colors hover:text-white">01033257024</a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-cyan-200" />
                <a href="https://wa.me/201033257024" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                  تواصل عبر واتساب
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-cyan-200" />
                <a href="mailto:info@alrayyan-cars.com" className="transition-colors hover:text-white">info@alrayyan-cars.com</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-200" />
                <span className="leading-7">شارع التسعين، التجمع الخامس، القاهرة، مصر</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-xs text-slate-500">
          <p>&copy; {currentYear} الريان كار. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
