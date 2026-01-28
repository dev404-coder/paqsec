import { Link } from 'react-router-dom';
import { AlertTriangle, Shield, Globe, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

export function ServicesSection() {
  const { t } = useLanguage();

  const services = [
    {
      icon: AlertTriangle,
      title: t('services.incident.title'),
      description: t('services.incident.description'),
      color: '#EE1216',
    },
    {
      icon: Shield,
      title: t('services.threat.title'),
      description: t('services.threat.description'),
      color: '#0043ff',
    },
    {
      icon: Globe,
      title: t('services.redteam.title'),
      description: t('services.redteam.description'),
      color: '#00AEFF',
    },
  ];

  return (
    <section className="relative py-20 bg-black">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,67,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,67,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-white">
            {t('services.title')}
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative p-8 bg-gradient-to-br from-[#0029BB]/20 to-black border border-[#0043ff]/20 rounded-xl hover:border-[#00AEFF]/50 transition-all duration-300 overflow-hidden"
              >
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-[#0043ff]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Glowing Effect */}
                <div
                  className="absolute -top-20 -right-20 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                  style={{ backgroundColor: service.color }}
                />

                <div className="relative">
                  <div
                    className="inline-flex p-4 rounded-xl mb-6 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${service.color}20` }}
                  >
                    <Icon size={32} style={{ color: service.color }} />
                  </div>

                  <h3 className="mb-4 text-white group-hover:text-[#00AEFF] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-gray-400 mb-6">
                    {service.description}
                  </p>

                  <Link
                    to="/servicos"
                    className="inline-flex items-center gap-2 text-[#00AEFF] hover:gap-4 transition-all"
                  >
                    {t('blog.readMore')}
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/servicos"
            className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-[#0043ff] text-white rounded-lg hover:bg-[#0043ff]/10 hover:border-[#00AEFF] transition-all duration-300"
          >

            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}