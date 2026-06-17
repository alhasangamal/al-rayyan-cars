'use client';

import React, { useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Car as CarIcon } from 'lucide-react';

interface ImageCarouselProps {
  images: (string | null)[];
  altText: string;
}

export default function ImageCarousel({ images, altText }: ImageCarouselProps) {
  const validImages = images.filter(Boolean) as string[];
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, direction: 'rtl' }, [Autoplay({ delay: 5000 })]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  if (validImages.length === 0) {
    return (
      <div className="flex aspect-[16/10] w-full items-center justify-center bg-white/5 text-cyan-100/70">
        <CarIcon className="h-24 w-24" />
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden" ref={emblaRef}>
      <div className="flex h-full touch-pan-y">
        {validImages.map((src, index) => (
          <div className="relative h-full min-w-0 shrink-0 grow-0 basis-full" key={index}>
            <Image
              src={src}
              alt={`${altText} - صورة ${index + 1}`}
              fill
              sizes="(max-w-5xl) 60vw, 100vw"
              className="object-contain p-8 drop-shadow-[0_42px_70px_rgba(0,0,0,0.75)]"
              priority={index === 0}
            />
          </div>
        ))}
      </div>

      {validImages.length > 1 && (
        <>
          <button
            onClick={scrollPrev}
            className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black/50 text-white backdrop-blur-md transition hover:bg-cyan-400 hover:text-black"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
          <button
            onClick={scrollNext}
            className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black/50 text-white backdrop-blur-md transition hover:bg-cyan-400 hover:text-black"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
        </>
      )}
    </div>
  );
}
