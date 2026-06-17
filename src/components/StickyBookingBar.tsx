'use client';

import { useState, useEffect } from 'react';
import { MessageSquare } from 'lucide-react';

interface StickyBookingBarProps {
  carName: string;
  pricePerDay: number;
  whatsappUrl: string;
}

export default function StickyBookingBar({ carName, pricePerDay, whatsappUrl }: StickyBookingBarProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show the bar after scrolling down a bit (e.g., 300px)
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 animate-in slide-in-from-bottom-4 md:hidden">
      <div className="border-t border-white/10 bg-black/80 p-4 backdrop-blur-xl">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-xs font-medium text-slate-400">احجز الآن</span>
            <span className="text-sm font-bold text-white">{carName}</span>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex flex-col items-end">
              <span className="text-sm font-extrabold text-cyan-300">{pricePerDay} ج.م</span>
              <span className="text-[10px] text-slate-400">/ يوم</span>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full bg-cyan-400 px-4 py-2.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-cyan-400/20 transition hover:bg-cyan-300"
            >
              <MessageSquare className="h-4 w-4" />
              <span>احجز</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
