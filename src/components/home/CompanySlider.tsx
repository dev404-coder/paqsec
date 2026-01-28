import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Target, Shield, Award } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const slides = [
  {
    title: 'Segurança que acompanha a estratégia',
    description: 'Na PAQSEC, alinhamos os objetivos estratégicos da organização com a segurança da informação, focando em agregar valor, elevar a maturidade digital e assegurar conformidade com normas e legislações locais e internacionais.',
    image: 'https://images.unsplash.com/photo-1764684809022-906c2daa23bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmNpZGVudCUyMHJlc3BvbnNlJTIwc2VjdXJpdHl8ZW58MXx8fHwxNzY0Njk0MjQ0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    icon: Target,
  },
  {
    title: 'Proteção Completa do Seu Negócio',
    description: 'Na PAQSEC Identificamos riscos, rastreamos ameaças e protegemos o que mais importa — sua reputação e continuidade do negócio.',
    image: 'https://images.unsplash.com/photo-1708807472445-d33589e6b090?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aHJlYXQlMjBpbnRlbGxpZ2VuY2UlMjBtb25pdG9yaW5nfGVufDF8fHx8MTc2NDY5NzQ3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    icon: Shield,
  },
  {
    title: 'A cibersegurança em Angola tem nome: PAQSEC',
    description: 'Liderando o mercado angolano com soluções de segurança digital de classe mundial, adaptadas à realidade e necessidades locais.',
    image: 'https://images.unsplash.com/photo-1638741015176-8f280df193f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlciUyMHNlY3VyaXR5JTIwZnV0dXJpc3RpY3xlbnwxfHx8fDE3NjQ2OTc0NzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    icon: Award,
  },
];

export function CompanySlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative py-20 bg-black overflow-hidden">
      {/* Animated Background Lines */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_49%,rgba(0,67,255,0.05)_49%,rgba(0,67,255,0.05)_51%,transparent_51%)] bg-[size:20px_20px] animate-[slide_20s_linear_infinite]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative">
          <div className="relative h-[500px] rounded-2xl overflow-hidden">
            {slides.map((slide, index) => {
              const Icon = slide.icon;
              return (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all duration-700 ${
                    index === currentSlide
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-95'
                  }`}
                >
                  <div className="relative h-full">
                    {/* Background Image */}
                    <ImageWithFallback
                      src={slide.image}
                      alt={slide.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/50" />

                    {/* Content */}
                    <div className="relative h-full flex items-center">
                      <div className="max-w-2xl p-12 space-y-6">
                        <div className="flex items-center gap-4">
                          <div className="p-4 bg-gradient-to-br from-[#0043ff] to-[#00AEFF] rounded-xl shadow-[0_0_30px_rgba(0,174,255,0.3)]">
                            <Icon size={40} className="text-white" />
                          </div>
                        </div>

                        <h2 className="text-white">
                          {slide.title}
                        </h2>

                        <p className="text-gray-300 text-lg leading-relaxed">
                          {slide.description}
                        </p>

                        {/* Progress Indicators */}
                        <div className="flex gap-3 pt-6">
                          {slides.map((_, i) => (
                            <button
                              key={i}
                              onClick={() => setCurrentSlide(i)}
                              className={`h-1.5 rounded-full transition-all duration-300 ${
                                i === currentSlide
                                  ? 'w-16 bg-gradient-to-r from-[#0043ff] to-[#00AEFF]'
                                  : 'w-8 bg-gray-600 hover:bg-gray-500'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/70 hover:bg-[#0043ff]/70 border border-[#0043ff]/50 rounded-full backdrop-blur-sm transition-all z-20"
          >
            <ChevronLeft size={24} className="text-white" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/70 hover:bg-[#0043ff]/70 border border-[#0043ff]/50 rounded-full backdrop-blur-sm transition-all z-20"
          >
            <ChevronRight size={24} className="text-white" />
          </button>
        </div>
      </div>
    </section>
  );
}
