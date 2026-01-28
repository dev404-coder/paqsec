import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'pt' | 'en';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('pt');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'pt' ? 'en' : 'pt');
  };

  const t = (key: string): string => {
    const keys = key.split('.');
    let value: any = translations[language];
    
    for (const k of keys) {
      value = value?.[k];
    }
    
    return value || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}

const translations = {
  pt: {
    nav: {
      home: 'Início',
      tool: 'Ferramenta Gratuita',
      services: 'Serviços',
      training: 'Treinamento & Carreira',
      blog: 'Blog',
      about: 'Sobre',
      contact: 'Contacto',
    },
    hero: {
      badge: 'CIBERSEGURANÇA AVANÇADA',
      title1: 'Cibersegurança',
      title2: 'que antecipa riscos —',
      title3: 'inteligência, investigação',
      title4: 'e proteção',
      description: 'Descubra se o seu email ou senha já apareceu em violações de dados. Verifique agora mesmo com a nossa ferramenta gratuita —',
      toolName: 'Olhar Atento',
      ctaPrimary: 'Verificar vazamentos',
      stats: {
        uptime: 'Uptime',
        monitoring: 'Monitoramento',
        clients: 'Clientes',
      },
    },
    services: {
      title: 'Nossos Serviços',
      subtitle: 'Soluções completas de cibersegurança para proteger seu negócio',
      incident: {
        title: 'Resposta a Incidentes',
        description: 'Resposta rápida e eficaz a incidentes de segurança para minimizar danos',
      },
      threat: {
        title: 'Threat Intelligence',
        description: 'Monitoramento contínuo de ameaças para proteger seus ativos digitais',
      },
      redteam: {
        title: 'Red Teaming',
        description: 'Simulações de ataques reais para testar e fortalecer suas defesas',
      },
      compliance: {
        title: 'Conformidade & Privacidade',
        description: 'Adequação às normas e regulamentações de proteção de dados',
      },
      pentest: {
        title: 'Pentest',
        description: 'Testes de penetração para identificar vulnerabilidades',
      },
      training: {
        title: 'Treinamento',
        description: 'Capacitação da sua equipe em segurança da informação',
      },
    },
    testimonials: {
      title: 'O que nossos clientes dizem',
      subtitle: 'Testemunhos de empresas que confiam na PAQSEC',
    },
    cta: {
      title: 'Pronto para proteger seu negócio?',
      description: 'Entre em contacto connosco e descubra como podemos ajudar a fortalecer a segurança digital da sua empresa.',
      button: 'Falar com especialista',
    },
    footer: {
      description: 'Inteligência e Segurança Digital. Lideramos a defesa digital com resiliência e precisão.',
      quickLinks: 'Links Rápidos',
      services: 'Serviços',
      contact: 'Contacto',
      rights: 'Todos os direitos reservados.',
      incidentResponse: 'Resposta a Incidentes',
      threatIntelligence: 'Threat Intelligence',
      redTeaming: 'Red Teaming',
      compliance: 'Conformidade & Privacidade',
    },
    tool: {
      title: 'PAQCheck - Verificador de Vazamentos',
      subtitle: 'Verifique se seu email ou senha foi comprometido em vazamentos de dados',
      emailTab: 'Verificar Email',
      passwordTab: 'Verificar Senha',
      emailPlaceholder: 'Digite seu email',
      passwordPlaceholder: 'Digite sua senha',
      checkButton: 'Verificar',
      checking: 'Verificando...',
      results: 'Resultados',
      safe: 'Seguro',
      warning: 'Alerta',
      emailSafe: 'Seu email não foi encontrado em vazamentos conhecidos.',
      emailCompromised: 'Seu email foi encontrado em {count} vazamento(s).',
      passwordWeak: 'Esta senha é fraca e foi encontrada em vazamentos.',
      passwordCompromised: 'Esta senha foi comprometida! Altere-a imediatamente.',
      recommendations: 'Recomendações',
    },
    about: {
      title: 'Sobre a PAQSEC',
      subtitle: 'Liderando a defesa digital em Angola',
      mission: 'Nossa Missão',
      missionText: 'Proteger empresas e organizações contra ameaças cibernéticas com inteligência, inovação e excelência.',
      vision: 'Nossa Visão',
      visionText: 'Ser a referência em cibersegurança em Angola e na região, promovendo um ambiente digital mais seguro.',
      values: 'Nossos Valores',
      excellence: 'Excelência',
      innovation: 'Inovação',
      integrity: 'Integridade',
      team: 'Nossa Equipe',
      teamSubtitle: 'Especialistas em cibersegurança',
    },
    contact: {
      title: 'Entre em Contacto',
      subtitle: 'Estamos aqui para ajudar a proteger seu negócio',
      name: 'Nome',
      email: 'Email',
      phone: 'Telefone',
      subject: 'Assunto',
      message: 'Mensagem',
      send: 'Enviar Mensagem',
      sending: 'Enviando...',
      info: 'Informações de Contacto',
      location: 'Luanda, Angola',
    },
    blog: {
      title: 'Blog',
      subtitle: 'Notícias e artigos sobre cibersegurança',
      readMore: 'Ler mais',
      categories: 'Categorias',
      all: 'Todos',
      security: 'Segurança',
      privacy: 'Privacidade',
      threats: 'Ameaças',
    },
    training: {
      title: 'Treinamento & Carreira',
      subtitle: 'Desenvolva suas habilidades em cibersegurança',
      courses: 'Cursos Disponíveis',
      careers: 'Oportunidades de Carreira',
      applyNow: 'Candidatar-se',
      learnMore: 'Saber mais',
    },
  },
  en: {
    nav: {
      home: 'Home',
      tool: 'Free Tool',
      services: 'Services',
      training: 'Training & Career',
      blog: 'Blog',
      about: 'About',
      contact: 'Contact',
    },
    hero: {
      badge: 'ADVANCED CYBERSECURITY',
      title1: 'Cybersecurity',
      title2: 'that anticipates risks —',
      title3: 'intelligence, investigation',
      title4: 'and protection',
      description: 'Find out if your email or password has appeared in data breaches. Check now with our free tool —',
      toolName: 'Watchful Eye',
      ctaPrimary: 'Check breaches',
      stats: {
        uptime: 'Uptime',
        monitoring: 'Monitoring',
        clients: 'Clients',
      },
    },
    services: {
      title: 'Our Services',
      subtitle: 'Complete cybersecurity solutions to protect your business',
      incident: {
        title: 'Incident Response',
        description: 'Fast and effective response to security incidents to minimize damage',
      },
      threat: {
        title: 'Threat Intelligence',
        description: 'Continuous threat monitoring to protect your digital assets',
      },
      redteam: {
        title: 'Red Teaming',
        description: 'Real attack simulations to test and strengthen your defenses',
      },
      compliance: {
        title: 'Compliance & Privacy',
        description: 'Compliance with data protection standards and regulations',
      },
      pentest: {
        title: 'Pentest',
        description: 'Penetration testing to identify vulnerabilities',
      },
      training: {
        title: 'Training',
        description: 'Training your team in information security',
      },
    },
    testimonials: {
      title: 'What our clients say',
      subtitle: 'Testimonials from companies that trust PAQSEC',
    },
    cta: {
      title: 'Ready to protect your business?',
      description: 'Contact us and discover how we can help strengthen your company\'s digital security.',
      button: 'Talk to a specialist',
    },
    footer: {
      description: 'Intelligence and Digital Security. We lead digital defense with resilience and precision.',
      quickLinks: 'Quick Links',
      services: 'Services',
      contact: 'Contact',
      rights: 'All rights reserved.',
      incidentResponse: 'Incident Response',
      threatIntelligence: 'Threat Intelligence',
      redTeaming: 'Red Teaming',
      compliance: 'Compliance & Privacy',
    },
    tool: {
      title: 'PAQCheck - Breach Checker',
      subtitle: 'Check if your email or password has been compromised in data breaches',
      emailTab: 'Check Email',
      passwordTab: 'Check Password',
      emailPlaceholder: 'Enter your email',
      passwordPlaceholder: 'Enter your password',
      checkButton: 'Check',
      checking: 'Checking...',
      results: 'Results',
      safe: 'Safe',
      warning: 'Warning',
      emailSafe: 'Your email was not found in known breaches.',
      emailCompromised: 'Your email was found in {count} breach(es).',
      passwordWeak: 'This password is weak and was found in breaches.',
      passwordCompromised: 'This password has been compromised! Change it immediately.',
      recommendations: 'Recommendations',
    },
    about: {
      title: 'About PAQSEC',
      subtitle: 'Leading digital defense in Angola',
      mission: 'Our Mission',
      missionText: 'Protect companies and organizations against cyber threats with intelligence, innovation and excellence.',
      vision: 'Our Vision',
      visionText: 'To be the reference in cybersecurity in Angola and the region, promoting a safer digital environment.',
      values: 'Our Values',
      excellence: 'Excellence',
      innovation: 'Innovation',
      integrity: 'Integrity',
      team: 'Our Team',
      teamSubtitle: 'Cybersecurity specialists',
    },
    contact: {
      title: 'Get in Touch',
      subtitle: 'We are here to help protect your business',
      name: 'Name',
      email: 'Email',
      phone: 'Phone',
      subject: 'Subject',
      message: 'Message',
      send: 'Send Message',
      sending: 'Sending...',
      info: 'Contact Information',
      location: 'Luanda, Angola',
    },
    blog: {
      title: 'Blog',
      subtitle: 'News and articles about cybersecurity',
      readMore: 'Read more',
      categories: 'Categories',
      all: 'All',
      security: 'Security',
      privacy: 'Privacy',
      threats: 'Threats',
    },
    training: {
      title: 'Training & Career',
      subtitle: 'Develop your cybersecurity skills',
      courses: 'Available Courses',
      careers: 'Career Opportunities',
      applyNow: 'Apply now',
      learnMore: 'Learn more',
    },
  },
};
