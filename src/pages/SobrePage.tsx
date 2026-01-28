import { Link } from 'react-router-dom';
import { Shield, Target, Eye, Heart, Sparkles, TrendingUp, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const values = [
  {
    icon: Heart,
    title: 'Confiança',
    description: 'Construímos relações sólidas e duradouras com clientes e parceiros.',
    color: '#0043ff',
  },
  {
    icon: Target,
    title: 'Excelência e Impacto',
    description: 'Entregamos soluções precisas, eficientes e de alto impacto, gerando transformação real para as organizações.',
    color: '#00AEFF',
  },
  {
    icon: Shield,
    title: 'Integridade e Transparência',
    description: 'Atuamos de forma ética e transparente em todas as operações.',
    color: '#0043ff',
  },
  {
    icon: Sparkles,
    title: 'Inovação',
    description: 'Buscamos continuamente novas formas de proteger e fortalecer a presença digital das organizações.',
    color: '#00AEFF',
  },
  {
    icon: TrendingUp,
    title: 'Sustentabilidade',
    description: 'Nossas ações geram impacto positivo e duradouro, promovendo um ecossistema digital seguro e responsável.',
    color: '#0043ff',
  },
  {
    icon: TrendingUp,
    title: 'Valor',
    description: 'Todas as soluções e serviços são pensados para gerar retorno estratégico e tangível para as organizações.',
    color: '#00AEFF',
  },
];

export function SobrePage() {
  return (
    <div className="pt-20 min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0043ff]/30 via-[#0029BB]/10 to-black">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,67,255,0.15),transparent_70%)]" />
        </div>

        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,67,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,67,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-[#0043ff]/20 border border-[#0043ff]/40 rounded-full mb-6">
              <p className="text-[#00AEFF] uppercase tracking-wider">Quem Somos</p>
            </div>

            <h1 className="mb-6 text-white">
              Sobre a <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0043ff] to-[#00AEFF]">PAQSEC</span>
            </h1>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-gray-300 leading-relaxed">
                A PAQ SEC nasceu da percepção de que, em muitas organizações, a cibersegurança ainda é tratada de forma reativa, limitada a "apagar incêndios digitais" em vez de prevenir riscos. Essa realidade despertou a necessidade de um novo olhar: mais estratégico, transformador e orientado para resultados.
              </p>

              <p className="text-gray-300 leading-relaxed">
                Na PAQ SEC, não oferecemos apenas soluções de defesa; propomos um modelo de cibersegurança que gera valor, inteligência e precisão estratégica, construindo confiança e fortalecendo a identidade digital das organizações, com o objetivo central de garantir a continuidade do negócio em um mundo digital cada vez mais complexo.
              </p>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#0043ff]/20 to-[#00AEFF]/20 blur-3xl" />
              <div className="relative h-[400px] rounded-xl overflow-hidden border border-[#0043ff]/30">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1638741015176-8f280df193f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlciUyMHNlY3VyaXR5JTIwZnV0dXJpc3RpY3xlbnwxfHx8fDE3NjQ2OTc0NzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="PAQSEC Office"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gradient-to-b from-black to-[#0029BB]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Mission */}
            <div className="relative p-8 bg-gradient-to-br from-[#0043ff]/20 to-black border border-[#0043ff]/30 rounded-xl overflow-hidden group hover:border-[#00AEFF]/50 transition-all duration-300">
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#0043ff]/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative">
                <div className="inline-flex p-4 bg-gradient-to-br from-[#0043ff]/20 to-[#00AEFF]/10 rounded-xl mb-6">
                  <Target size={40} className="text-[#00AEFF]" />
                </div>

                <h2 className="mb-4 text-white">
                  Nossa Missão
                </h2>

                <div className="mb-6 p-4 bg-[#0043ff]/10 border-l-4 border-[#00AEFF] rounded">
                  <p className="text-[#00AEFF] text-lg italic">
                    "Construindo confiança na era digital."
                  </p>
                </div>

                <p className="text-gray-300 leading-relaxed">
                  Garantir que organizações operem de forma segura e resiliente no ambiente digital, prevenindo riscos cibernéticos, fortalecendo sua identidade digital e assegurando a continuidade dos negócios com inteligência, estratégia e confiança.
                </p>
              </div>
            </div>

            {/* Vision */}
            <div className="relative p-8 bg-gradient-to-br from-[#00AEFF]/20 to-black border border-[#00AEFF]/30 rounded-xl overflow-hidden group hover:border-[#0043ff]/50 transition-all duration-300">
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#00AEFF]/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative">
                <div className="inline-flex p-4 bg-gradient-to-br from-[#00AEFF]/20 to-[#0043ff]/10 rounded-xl mb-6">
                  <Eye size={40} className="text-[#00AEFF]" />
                </div>

                <h2 className="mb-4 text-white">
                  Nossa Visão
                </h2>

                <p className="text-gray-300 leading-relaxed">
                  Ser referência em cibersegurança em Angola e na região, transformando a forma como organizações percebem e gerenciam riscos digitais, promovendo um ecossistema seguro, inovador e confiável.
                </p>

                <Link
                  to="/servicos"
                  className="inline-flex items-center gap-2 mt-6 text-[#00AEFF] hover:gap-4 transition-all"
                >
                  Ver nossos serviços
                  <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4 text-white">
              Nossos Valores
            </h2>
            <p className="text-gray-300 max-w-3xl mx-auto">
              Os princípios que guiam todas as nossas ações e decisões
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="group relative p-8 bg-gradient-to-br from-[#0029BB]/20 to-black border border-[#0043ff]/20 rounded-xl hover:border-[#00AEFF]/50 transition-all duration-300 overflow-hidden"
                >
                  {/* Glow Effect */}
                  <div
                    className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                    style={{ backgroundColor: value.color }}
                  />

                  <div className="relative">
                    <div
                      className="inline-flex p-4 rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300"
                      style={{ backgroundColor: `${value.color}20` }}
                    >
                      <Icon size={32} style={{ color: value.color }} />
                    </div>

                    <h3 className="mb-4 text-white">
                      {value.title}
                    </h3>

                    <p className="text-gray-400 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0043ff] via-[#0029BB] to-black">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(0,174,255,0.2),transparent_50%)]" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-6 text-white">
            Quer conhecer mais sobre a PAQSEC?
          </h2>
          <p className="text-gray-200 text-lg mb-8">
            Entre em contacto conosco e descubra como podemos proteger a sua organização.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contacto"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#0043ff] rounded-lg hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all duration-300 group"
            >
              Fale Conosco
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            <Link
              to="/servicos"
              className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all duration-300"
            >
              Ver Serviços
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
