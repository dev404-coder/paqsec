import { AlertTriangle, Shield, FileCheck, Target, Search, BarChart3, MonitorDot, Lock, Users } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const services = [
  {
    icon: AlertTriangle,
    title: 'Resposta a Incidentes (DFIR)',
    description: 'Identificamos, contemos e erradicamos incidentes de segurança rapidamente, garantindo continuidade de operações e preservação de evidências digitais conforme ISO/IEC 27037.',
    image: '/1.jpg',
    color: '#EE1216',
  },
  {
    icon: Shield,
    title: 'Threat Intelligence & DRP',
    description: 'Monitoramos a superfície digital da sua organização para detectar vazamentos, exposições e ameaças emergentes, possibilitando respostas rápidas e proativas.',
    image: 'threat_intelligence_drp.png',
    color: '#0043ff',
  },
  {
    icon: FileCheck,
    title: 'Conformidade & Privacidade',
    description: 'Transformamos a LPDP (Lei de Proteção de Dados Pessoais de Angola) e normas como a ISO/IEC 27001 em vantagem competitiva, com políticas robustas e segurança integrada ao negócio.',
    image: 'conformidade_e_privacidade.png',
    color: '#00AEFF',
  },
  {
    icon: Target,
    title: 'Red Teaming',
    description: 'Pensamos como os atacantes. Simulamos campanhas avançadas para testar a sua resiliência e desafiar a sua capacidade de defesa.',
    image: 'red_teaming.jpg',
    color: '#EE1216',
  },
  {
    icon: Search,
    title: 'Verificação de Antecedentes & Due Diligence',
    description: 'Proteja decisões críticas: investigação rigorosa de colaboradores, fornecedores e parceiros, avaliação de riscos reputacionais, compliance e exposição legal antes de contratar ou fechar negócios.',
    image: 'https://images.unsplash.com/photo-1638741015176-8f280df193f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlciUyMHNlY3VyaXR5JTIwZnV0dXJpc3RpY3xlbnwxfHx8fDE3NjQ2OTc0NzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    color: '#0043ff',
  },
  {
    icon: BarChart3,
    title: 'GRC (Governança, Risco & Conformidade)',
    description: 'Governança sólida, gestão de risco inteligente e conformidade estratégica para proteger o presente e preparar o futuro da sua organização.',
    image: 'https://images.unsplash.com/photo-1759771618528-8179a49ae81a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwcHJvdGVjdGlvbiUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzY0Njk3NDc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    color: '#00AEFF',
  },
  {
    icon: MonitorDot,
    title: 'Soluções EDR / XDR / NDR – Proteção Avançada e Inteligente',
    description: 'As soluções EDR (Endpoint Detection & Response), XDR (Extended Detection & Response) e NDR (Network Detection & Response) da PAQ SEC fornecem monitoramento, detecção e resposta avançada a ameaças em múltiplos níveis da infraestrutura digital.',
    image: 'https://images.unsplash.com/photo-1760199789463-b523db55dd8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwZGlnaXRhbCUyMG5ldHdvcmt8ZW58MXx8fHwxNzY0NjMwMzc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    color: '#0043ff',
  },
  {
    icon: Lock,
    title: 'VAPT (Testes de Vulnerabilidade & Intrusão)',
    description: 'Detectamos vulnerabilidades críticas e pontos fracos. Avaliamos o nível de exposição a ameaças cibernéticas. Priorizamos correções com base no risco real para o negócio. Fortalecemos a segurança digital e garantimos a continuidade do negócio.',
    image: 'https://images.unsplash.com/photo-1638741015176-8f280df193f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlciUyMHNlY3VyaXR5JTIwZnV0dXJpc3RpY3xlbnwxfHx8fDE3NjQ2OTc0NzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    color: '#EE1216',
  },
  {
    icon: Users,
    title: 'Formação & Consciencialização em Cibersegurança',
    description: 'Porque a sua equipa é a primeira linha de defesa: treinamentos práticos, certificações e programas de sensibilização que criam uma verdadeira cultura de segurança.',
    image: 'https://images.unsplash.com/photo-1763656445798-7ed72eda7aaf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWN1cml0eSUyMHRyYWluaW5nJTIwdGVhbXxlbnwxfHx8fDE3NjQ2OTc0Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    color: '#00AEFF',
  },
];

export function ServicosPage() {
  return (
    <div className="pt-20 min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0029BB]/20 via-black to-black">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,67,255,0.1),transparent_70%)]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mb-6 text-white">
            Nossos Serviços
          </h1>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Soluções completas e especializadas para proteger sua organização contra riscos digitais 
            e garantir conformidade com as melhores práticas internacionais.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`grid lg:grid-cols-2 gap-8 items-center ${
                    isEven ? '' : 'lg:grid-flow-dense'
                  }`}
                >
                  {/* Image */}
                  <div className={`relative ${isEven ? '' : 'lg:col-start-2'}`}>
                    <div className="relative h-[400px] rounded-xl overflow-hidden group">
                      <ImageWithFallback
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                      
                      {/* Icon Overlay */}
                      <div
                        className="absolute bottom-6 right-6 p-4 rounded-xl backdrop-blur-sm"
                        style={{ backgroundColor: `${service.color}30` }}
                      >
                        <Icon size={40} style={{ color: service.color }} />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`space-y-6 ${isEven ? '' : 'lg:col-start-1 lg:row-start-1'}`}>
                    <div className="flex items-center gap-4">
                      <div
                        className="p-4 rounded-xl"
                        style={{ backgroundColor: `${service.color}20` }}
                      >
                        <Icon size={32} style={{ color: service.color }} />
                      </div>
                      <div className="h-0.5 flex-1 bg-gradient-to-r from-current to-transparent" style={{ color: service.color }} />
                    </div>

                    <h2 className="text-white">
                      {service.title}
                    </h2>

                    <p className="text-gray-300 leading-relaxed">
                      {service.description}
                    </p>

                    <button
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg transition-all border-2"
                      style={{
                        borderColor: service.color,
                        color: service.color,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = `${service.color}20`;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                      }}
                    >
                      Solicitar Consultoria
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#0043ff] via-[#0029BB] to-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-6 text-white">
            Precisa de uma Solução Personalizada?
          </h2>
          <p className="text-gray-200 mb-8">
            Cada organização tem necessidades únicas. Entre em contacto conosco para discutir 
            como podemos adaptar nossos serviços às suas necessidades específicas.
          </p>
          <button className="px-8 py-4 bg-white text-[#0043ff] rounded-lg hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all duration-300">
            Falar com Especialista
          </button>
        </div>
      </section>
    </div>
  );
}
