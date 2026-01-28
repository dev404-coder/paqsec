import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Lock, Eye } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

const slides = [
  {
    title: 'Proteção Digital de Última Geração',
    description: 'Tecnologia avançada de detecção e resposta a ameaças que antecipa ataques antes que eles aconteçam. Monitoramento 24/7 com inteligência artificial.',
    image: 'https://images.unsplash.com/photo-1638741015176-8f280df193f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlciUyMHNlY3VyaXR5JTIwZnV0dXJpc3RpY3xlbnwxfHx8fDE3NjQ2OTc0NzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    icon: Lock,
  },
  {
    title: 'Visibilidade Total da Sua Infraestrutura',
    description: 'Veja o que os hackers veem. Mapeamento completo da superfície de ataque, identificação de vulnerabilidades e monitoramento contínuo de todos os seus ativos digitais.',
    image: 'https://images.unsplash.com/photo-1759771618528-8179a49ae81a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwcHJvdGVjdGlvbiUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzY0Njk3NDc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    icon: Eye,
  },
];

export function FuturisticSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative py-20 bg-gradient-to-b from-black via-[#0029BB]/10 to-black overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,67,255,0.1),transparent_50%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative">
          {/* Slider Container */}
          <div className="relative h-[600px] rounded-2xl overflow-hidden">
            {slides.map((slide, index) => {
              const Icon = slide.icon;
              return (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all duration-700 ${
                    index === currentSlide
                      ? 'opacity-100 translate-x-0'
                      : index < currentSlide
                      ? 'opacity-0 -translate-x-full'
                      : 'opacity-0 translate-x-full'
                  }`}
                >
                  <div className="grid lg:grid-cols-2 gap-8 h-full items-center">
                    {/* Content */}
                    <div className="space-y-6 p-8">
                      <div className="flex items-center gap-4">
                        <div className="p-4 bg-gradient-to-br from-[#0043ff] to-[#00AEFF] rounded-xl">
                          <Icon size={32} className="text-white" />
                        </div>
                        <div className="h-1 flex-1 bg-gradient-to-r from-[#0043ff] to-transparent" />
                      </div>

                      <h2 className="text-white">
                        {slide.title}
                      </h2>

                      <p className="text-gray-300">
                        {slide.description}
                      </p>

                      <div className="flex gap-4 pt-4">
                        {slides.map((_, i) => (
                          <button
                            key={i}
                            onClick={() => setCurrentSlide(i)}
                            className={`h-1 rounded-full transition-all duration-300 ${
                              i === currentSlide
                                ? 'w-12 bg-[#00AEFF]'
                                : 'w-6 bg-gray-600 hover:bg-gray-500'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Image */}
                    <div className="relative h-full">
                      <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent z-10" />
                      <ImageWithFallback
                        src={slide.image}
                        alt={slide.title}
                        className="w-full h-full object-cover rounded-xl"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-xl" />
                      
                      {/* Glowing Border Effect */}
                      <div className="absolute inset-0 rounded-xl border-2 border-[#0043ff]/30" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-[#0043ff]/50 border border-[#0043ff]/30 rounded-full backdrop-blur-sm transition-all z-20"
          >
            <ChevronLeft size={24} className="text-white" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-[#0043ff]/50 border border-[#0043ff]/30 rounded-full backdrop-blur-sm transition-all z-20"
          >
            <ChevronRight size={24} className="text-white" />
          </button>
        </div>
      </div>
    </section>
  );
}
