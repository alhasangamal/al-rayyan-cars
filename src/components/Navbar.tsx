'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, PhoneCall, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'الرئيسية', href: '/' },
    { name: 'السيارات المتاحة', href: '/cars' },
    { name: 'من نحن', href: '/about' },
    { name: 'اتصل بنا', href: '/contact' },
  ];

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/75 text-white backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-1 transition-colors hover:text-cyan-100 sm:gap-2">
            <span className="relative h-14 w-28 overflow-hidden rounded-xl sm:w-32">
              <Image
                src="/logo-cropped.png"
                alt="شعار الريان كار"
                fill
                priority
                sizes="176px"
                className="object-contain object-center"
              />
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block text-lg font-extrabold tracking-normal text-white">الريان كار</span>
              <span className="block text-xs font-bold text-cyan-200">تأجير سيارات بثقة وراحة</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`border-b-2 py-2 text-sm font-bold transition-colors ${isActive(link.href)
                  ? 'border-cyan-300 text-cyan-100'
                  : 'border-transparent text-slate-300 hover:border-cyan-300/30 hover:text-white'
                  }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            <a href="tel:+201033257024" className="flex items-center gap-2 text-sm font-semibold text-slate-300 transition-colors hover:text-white">
              <PhoneCall className="h-4 w-4 text-cyan-200" />
              <span>01033257024</span>
            </a>
            <Link
              href="/cars"
              className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-extrabold text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:bg-cyan-300"
            >
              احجز سيارة الآن
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            className="inline-flex items-center justify-center rounded-full border border-white/10 p-2 text-slate-200 hover:bg-white/10 md:hidden"
            aria-controls="mobile-menu"
            aria-expanded={isOpen}
          >
            <span className="sr-only">فتح القائمة الرئيسية</span>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-white/10 bg-black/95 md:hidden" id="mobile-menu">
          <div className="space-y-1 px-4 pb-4 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block rounded-2xl px-3 py-2 text-base font-bold transition-colors ${isActive(link.href) ? 'bg-cyan-300/10 text-cyan-100' : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="mt-4 border-t border-white/10 pt-4">
              <Link
                href="/cars"
                onClick={() => setIsOpen(false)}
                className="block rounded-full bg-cyan-400 px-4 py-2.5 text-center text-base font-extrabold text-slate-950"
              >
                احجز سيارة الآن
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
