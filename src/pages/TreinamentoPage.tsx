import { GraduationCap, Users, Target, Shield, Briefcase, BookOpen, Mail, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const programs = [
  {
    icon: Shield,
    title: 'Blue Team Training',
    description: 'Formação avançada em defesa cibernética, monitoramento de ameaças e resposta a incidentes.',
    duration: '40 horas',
    level: 'Intermediário/Avançado',
  },
  {
    icon: Target,
    title: 'Red Team Operations',
    description: 'Técnicas ofensivas, testes de penetração e simulação de ataques avançados.',
    duration: '40 horas',
    level: 'Avançado',
  },
  {
    icon: Users,
    title: 'Purple Team Integration',
    description: 'Combinação de técnicas ofensivas e defensivas para maximizar a segurança organizacional.',
    duration: '32 horas',
    level: 'Intermediário',
  },
  {
    icon: Mail,
    title: 'Phishing Awareness',
    description: 'Programa de consciencialização contra ataques de engenharia social e phishing.',
    duration: '8 horas',
    level: 'Todos os níveis',
  },
  {
    icon: AlertTriangle,
    title: 'Resposta a Incidentes',
    description: 'Procedimentos práticos para identificação, contenção e erradicação de incidentes de segurança.',
    duration: '24 horas',
    level: 'Intermediário',
  },
  {
    icon: BookOpen,
    title: 'Workshops Executivos',
    description: 'Sessões exclusivas para conselhos de administração, com foco em gestão de crises e governança.',
    duration: '4-8 horas',
    level: 'Executivo',
  },
];

function AlertTriangle(props: any) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
      <line x1="12" y1="9" x2="12" y2="13"/>
      <line x1="12" y1="17" x2="12.01" y2="17"/>
    </svg>
  );
}

export function TreinamentoPage() {
  return (
    <div className="pt-20 min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0043ff]/30 via-[#0029BB]/10 to-black">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,67,255,0.15),transparent_70%)]" />
        </div>

        {/* Animated Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,67,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,67,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block px-4 py-2 bg-[#0043ff]/20 border border-[#0043ff]/40 rounded-full mb-6">
            <p className="text-[#00AEFF] uppercase tracking-wider">
              Programas Profissionais de Cibersegurança
            </p>
          </div>

          <h1 className="mb-6 text-white">
            Treinamento & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0043ff] to-[#00AEFF]">Carreira</span>
          </h1>

          <p className="text-gray-300 text-lg max-w-3xl mx-auto mb-12">
            Formação prática para equipas técnicas e executivos: Blue/Red/Purple Team, phishing awareness e resposta a incidentes.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#0043ff] to-[#00AEFF] text-white rounded-lg hover:shadow-[0_0_40px_rgba(0,174,255,0.5)] transition-all duration-300 group">
              Solicitar Proposta
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </button>
            <button className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-[#0043ff] text-white rounded-lg hover:bg-[#0043ff]/10 hover:border-[#00AEFF] transition-all duration-300">
              Ver Programas
            </button>
          </div>
        </div>
      </section>

      {/* Exclusive Section */}
      <section className="relative py-20 bg-gradient-to-b from-black to-[#0029BB]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 bg-[#0043ff]/10 border border-[#0043ff]/30 rounded-full mb-4">
              <p className="text-[#00AEFF]">Exclusivo para empresas</p>
            </div>
            <h2 className="mb-4 text-white">
              Eleve a maturidade em cibersegurança da sua organização
            </h2>
            <p className="text-gray-300 max-w-3xl mx-auto">
              Junte-se a dezenas de empresas que já transformaram sua postura de defesa com os programas exclusivos da PAQSEC.
            </p>
          </div>

          {/* Programs Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => {
              const Icon = program.icon;
              return (
                <div
                  key={index}
                  className="group relative p-8 bg-gradient-to-br from-[#0029BB]/20 to-black border border-[#0043ff]/20 rounded-xl hover:border-[#00AEFF]/50 transition-all duration-300 overflow-hidden"
                >
                  {/* Glow Effect */}
                  <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#0043ff]/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="relative">
                    <div className="inline-flex p-4 bg-gradient-to-br from-[#0043ff]/20 to-[#00AEFF]/10 rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Icon size={32} className="text-[#00AEFF]" />
                    </div>

                    <h3 className="mb-4 text-white">
                      {program.title}
                    </h3>

                    <p className="text-gray-400 mb-6 min-h-[80px]">
                      {program.description}
                    </p>

                    <div className="flex flex-col gap-2 text-sm">
                      <div className="flex items-center gap-2 text-gray-400">
                        <div className="w-2 h-2 bg-[#00AEFF] rounded-full" />
                        <span>Duração: {program.duration}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-400">
                        <div className="w-2 h-2 bg-[#00AEFF] rounded-full" />
                        <span>Nível: {program.level}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Executive Highlight */}
          <div className="mt-16 p-8 bg-gradient-to-r from-[#0043ff]/10 via-[#0029BB]/10 to-transparent border border-[#0043ff]/30 rounded-xl">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="mb-4 text-white">
                  Workshops Executivos
                </h3>
                <p className="text-gray-300 mb-6">
                  Sessões exclusivas para conselhos de administração, com foco em gestão de crises e governança em cibersegurança.
                </p>
                <button className="inline-flex items-center gap-2 px-6 py-3 bg-[#0043ff] text-white rounded-lg hover:bg-[#0029BB] transition-colors">
                  Fale com a Equipe
                  <ArrowRight size={20} />
                </button>
              </div>
              <div className="relative h-64 rounded-lg overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1763656445798-7ed72eda7aaf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWN1cml0eSUyMHRyYWluaW5nJTIwdGVhbXxlbnwxfHx8fDE3NjQ2OTc0Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Executive Workshop"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Career Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4 text-white">
              Oportunidades de Carreira
            </h2>
            <p className="text-gray-300 max-w-3xl mx-auto">
              Faça parte da equipa que está a transformar a cibersegurança em Angola
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Job Opportunities */}
            <div className="relative p-8 bg-gradient-to-br from-[#0029BB]/20 to-black border border-[#0043ff]/30 rounded-xl overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#0043ff]/10 rounded-full blur-3xl" />
              
              <div className="relative">
                <div className="inline-flex p-4 bg-gradient-to-br from-[#0043ff]/20 to-[#00AEFF]/10 rounded-xl mb-6">
                  <Briefcase size={40} className="text-[#00AEFF]" />
                </div>

                <h3 className="mb-4 text-white">
                  Oportunidades de Emprego
                </h3>

                <p className="text-gray-300 mb-6 leading-relaxed">
                  Na PAQ SEC, buscamos profissionais talentosos que queiram fazer a diferença na cibersegurança em Angola e na região. Se você acredita que tem o que é preciso para ingressar em nossa equipe excepcionalmente dinâmica, envie seu currículo para <a href="mailto:rh@paqsec.com" className="text-[#00AEFF] hover:underline">rh@paqsec.com</a> e entraremos em contato.
                </p>

                <div className="p-4 bg-[#EE1216]/10 border border-[#EE1216]/30 rounded-lg mb-6">
                  <p className="text-gray-300">
                    <span className="text-[#EE1216]">⚠</span> Não há vagas disponíveis no momento.
                  </p>
                </div>

                <a
                  href="mailto:rh@paqsec.com"
                  className="inline-flex items-center gap-2 text-[#00AEFF] hover:gap-4 transition-all"
                >
                  Enviar Currículo
                  <Mail size={20} />
                </a>
              </div>
            </div>

            {/* Internships */}
            <div className="relative p-8 bg-gradient-to-br from-[#0029BB]/20 to-black border border-[#0043ff]/30 rounded-xl overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#00AEFF]/10 rounded-full blur-3xl" />
              
              <div className="relative">
                <div className="inline-flex p-4 bg-gradient-to-br from-[#00AEFF]/20 to-[#0043ff]/10 rounded-xl mb-6">
                  <GraduationCap size={40} className="text-[#00AEFF]" />
                </div>

                <h3 className="mb-4 text-white">
                  Estágios para Estudantes
                </h3>

                <p className="text-gray-300 mb-6 leading-relaxed">
                  Valorizamos a energia e as ideias frescas que estudantes trazem. Nossos estágios e programas de treinamento oferecem experiência prática em cibersegurança, mentorias especializadas e oportunidades de desenvolvimento profissional.
                </p>

                <p className="text-gray-300 mb-6">
                  Se você é estudante e quer começar sua jornada na segurança digital, envie-nos seu currículo para: <a href="mailto:rh@paqsec.com" className="text-[#00AEFF] hover:underline">rh@paqsec.com</a> e entraremos em contato.
                </p>

                <a
                  href="mailto:rh@paqsec.com"
                  className="inline-flex items-center gap-2 text-[#00AEFF] hover:gap-4 transition-all"
                >
                  Candidatar-se
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Benefits Section */}
          <div className="mt-16 p-8 bg-gradient-to-br from-[#0029BB]/10 to-transparent border border-[#0043ff]/20 rounded-xl">
            <h3 className="mb-8 text-white text-center">
              Por que trabalhar na PAQSEC?
            </h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="inline-flex p-3 bg-[#0043ff]/10 rounded-lg mb-3">
                  <Target size={24} className="text-[#00AEFF]" />
                </div>
                <p className="text-gray-300">Projetos Desafiadores</p>
              </div>
              <div className="text-center">
                <div className="inline-flex p-3 bg-[#0043ff]/10 rounded-lg mb-3">
                  <Users size={24} className="text-[#00AEFF]" />
                </div>
                <p className="text-gray-300">Equipa Excepcional</p>
              </div>
              <div className="text-center">
                <div className="inline-flex p-3 bg-[#0043ff]/10 rounded-lg mb-3">
                  <GraduationCap size={24} className="text-[#00AEFF]" />
                </div>
                <p className="text-gray-300">Crescimento Contínuo</p>
              </div>
              <div className="text-center">
                <div className="inline-flex p-3 bg-[#0043ff]/10 rounded-lg mb-3">
                  <Shield size={24} className="text-[#00AEFF]" />
                </div>
                <p className="text-gray-300">Impacto Real</p>
              </div>
            </div>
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
            Pronto para começar sua jornada?
          </h2>
          <p className="text-gray-200 text-lg mb-8">
            Entre em contacto conosco e descubra como podemos ajudar a sua equipa ou carreira.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:rh@paqsec.com"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#0043ff] rounded-lg hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all duration-300"
            >
              Contactar RH
              <Mail size={20} />
            </a>
            <button className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all duration-300">
              Ver Programas
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
