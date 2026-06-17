import type { Metadata } from 'next';
import { Cairo } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BrandedSplashController from '@/components/BrandedSplashController';
import ScrollToTopButton from '@/components/ScrollToTopButton';
import './globals.css';

const cairo = Cairo({
  subsets: ['arabic'],
  variable: '--font-cairo',
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'الريان كار | تأجير سيارات بثقة وراحة',
  description: 'استأجر سيارتك بسهولة مع الريان كار. تأجير سيارات حديثة داخل مصر بثقة وراحة، أسعار واضحة، وحجز سريع عبر واتساب.',
  keywords: ['الريان كار', 'تأجير سيارات بثقة وراحة', 'تأجير سيارات في مصر', 'ايجار سيارات القاهرة', 'تأجير سيارات يومي', 'تأجير سيارات شهري'],
  icons: {
    icon: [
      { url: '/favicon.png', sizes: '256x256', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

import { Toaster } from 'sonner';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} h-full`}>
      <body
        suppressHydrationWarning
        className="flex min-h-full flex-col bg-black font-sans text-slate-100 antialiased"
      >
        <BrandedSplashController />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <ScrollToTopButton />
        <Toaster position="top-center" richColors theme="dark" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'الريان كار لتأجير السيارات',
              image: 'https://alrayyan-cars.com/favicon.png',
              '@id': 'https://alrayyan-cars.com',
              url: 'https://alrayyan-cars.com',
              telephone: '+201033257024',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'شارع التسعين',
                addressLocality: 'التجمع الخامس',
                addressRegion: 'القاهرة',
                addressCountry: 'EG',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: 30.0131,
                longitude: 31.4334,
              },
              openingHoursSpecification: {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: [
                  'Monday',
                  'Tuesday',
                  'Wednesday',
                  'Thursday',
                  'Friday',
                  'Saturday',
                  'Sunday',
                ],
                opens: '09:00',
                closes: '22:00',
              },
              sameAs: [
                'https://wa.me/201033257024',
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
