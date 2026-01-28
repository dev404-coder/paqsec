import { HeroSection } from '../components/home/HeroSection';
import { FuturisticSlider } from '../components/home/FuturisticSlider';
import { ServicesSection } from '../components/home/ServicesSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { CompanySlider } from '../components/home/CompanySlider';
import { CTASection } from '../components/home/CTASection';

export function HomePage() {
  return (
    <div className="pt-20">
      <HeroSection />
      <FuturisticSlider />
      <ServicesSection />
      <TestimonialsSection />
      <CompanySlider />
      <CTASection />
    </div>
  );
}
