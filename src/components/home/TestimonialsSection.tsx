import { Star, Quote } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const testimonials = [
  {
    name: 'Carlos Mendes',
    position: 'CTO',
    company: 'Tech Solutions Angola',
    content: 'A PAQSEC transformou completamente nossa postura de segurança. A equipe é extremamente profissional e as soluções implementadas nos deram a tranquilidade que precisávamos.',
    rating: 5,
  },
  {
    name: 'Ana Silva',
    position: 'Diretora de TI',
    company: 'Banco Nacional',
    content: 'Excelente serviço de resposta a incidentes. Quando enfrentamos uma tentativa de ataque, a PAQSEC agiu rapidamente e conseguiu mitigar todos os riscos.',
    rating: 5,
  },
  {
    name: 'João Santos',
    position: 'CEO',
    company: 'Empresa de Telecomunicações',
    content: 'A conformidade com a LPDP era um desafio enorme para nós. A PAQSEC não só nos ajudou a estar em conformidade, mas também transformou isso numa vantagem competitiva.',
    rating: 5,
  },
];

export function TestimonialsSection() {
  const { t } = useLanguage();

  return (
    <section className="relative py-20 bg-gradient-to-b from-black via-[#0029BB]/5 to-black">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,67,255,0.1),transparent_70%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-white">
            {t('testimonials.title')}
          </h2>
          <p className="text-gray-400">
            {t('testimonials.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative p-8 bg-gradient-to-br from-[#0029BB]/20 to-black border border-[#0043ff]/30 rounded-xl hover:border-[#00AEFF]/50 transition-all duration-300"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 opacity-10">
                <Quote size={60} className="text-[#00AEFF]" />
              </div>

              <div className="relative">
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-[#00AEFF] text-[#00AEFF]"
                    />
                  ))}
                </div>

                {/* Content */}
                <p className="text-gray-300 mb-6 italic">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="pt-6 border-t border-[#0043ff]/30">
                  <p className="text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-[#00AEFF]">
                    {testimonial.position}
                  </p>
                  <p className="text-gray-400">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}