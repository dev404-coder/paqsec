import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Mail } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

export function CTASection() {
  const { t } = useLanguage();

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0043ff] via-[#0029BB] to-black">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(0,174,255,0.2),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(238,18,22,0.1),transparent_50%)]" />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 border border-[#00AEFF]/30 rounded-full animate-pulse" />
      <div className="absolute bottom-10 right-10 w-32 h-32 border border-[#00AEFF]/20 rounded-full animate-pulse delay-1000" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          <h2 className="text-white">
            {t('cta.title')}
          </h2>

          <p className="text-gray-200 max-w-3xl mx-auto text-lg">
            {t('cta.description')}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Link
              to="/contacto"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#0043ff] rounded-lg hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all duration-300 group"
            >
              {t('cta.button')}
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>

            <Link
              to="/ferramenta"
              className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white/10 transition-all duration-300"
            >
              {t('hero.ctaPrimary')}
            </Link>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center pt-12 text-gray-200">
            <div className="flex items-center gap-3">
              <Phone size={20} className="text-[#00AEFF]" />
              <span>+244 XXX XXX XXX</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail size={20} className="text-[#00AEFF]" />
              <span>contato@paqsec.com</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}