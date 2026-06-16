import PremiumHeroSection from '@/components/PremiumHeroSection';
import FeaturedCars from '@/components/FeaturedCars';
import WhyChooseUs from '@/components/WhyChooseUs';
import HowItWorks from '@/components/HowItWorks';
import Reviews from '@/components/Reviews';
import ContactCTA from '@/components/ContactCTA';
import TrustHighlights from '@/components/TrustHighlights';
import RentalRequirements from '@/components/RentalRequirements';
import { getFeaturedCars, getShowcaseCars } from '@/lib/cars';

export default async function Home() {
  const [featuredCars, showcaseCars] = await Promise.all([
    getFeaturedCars(),
    getShowcaseCars(),
  ]);

  return (
    <div className="flex min-h-screen flex-col bg-black">
      <PremiumHeroSection showcaseCars={showcaseCars} />
      <TrustHighlights />
      <FeaturedCars cars={featuredCars} />
      <WhyChooseUs />
      <HowItWorks />
      <RentalRequirements />
      <Reviews />
      <ContactCTA />
    </div>
  );
}
