'use client';

import { useEffect, useState } from 'react';
import LoadingRoadAnimation from './LoadingRoadAnimation';

const splashDuration = 6000;
const carDuration = 5.4;

export default function BrandedSplashController() {
  const [isVisible, setIsVisible] = useState(true);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    const leaveTimer = window.setTimeout(() => {
      setIsLeaving(true);
    }, splashDuration);

    const removeTimer = window.setTimeout(() => {
      setIsVisible(false);
    }, splashDuration + 800);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-black transition-opacity duration-700 ${
        isLeaving ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      aria-live="polite"
    >
      <LoadingRoadAnimation fullScreen duration={carDuration} loop={false} />
    </div>
  );
}
