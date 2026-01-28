import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import logo from 'figma:asset/logo_paqsec.png';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-black border-t border-[#0043ff]/20 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="space-y-4">
            <img src={logo} alt="PAQ SEC" className="h-12" />
            <p className="text-gray-400">
              {t('footer.description')}
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="mb-4 text-[#00AEFF]">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-[#00AEFF] transition-colors">{t('nav.home')}</Link></li>
              <li><Link to="/ferramenta" className="text-gray-400 hover:text-[#00AEFF] transition-colors">{t('nav.tool')}</Link></li>
              <li><Link to="/servicos" className="text-gray-400 hover:text-[#00AEFF] transition-colors">{t('nav.services')}</Link></li>
              <li><Link to="/treinamento" className="text-gray-400 hover:text-[#00AEFF] transition-colors">{t('nav.training')}</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-[#00AEFF] transition-colors">{t('nav.blog')}</Link></li>
              <li><Link to="/sobre" className="text-gray-400 hover:text-[#00AEFF] transition-colors">{t('nav.about')}</Link></li>
            </ul>
          </div>

          {/* Serviços */}
          <div>
            <h3 className="mb-4 text-[#00AEFF]">{t('footer.services')}</h3>
            <ul className="space-y-2 text-gray-400">
              <li>{t('footer.incidentResponse')}</li>
              <li>{t('footer.threatIntelligence')}</li>
              <li>{t('footer.redTeaming')}</li>
              <li>{t('footer.compliance')}</li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="mb-4 text-[#00AEFF]">{t('footer.contact')}</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-gray-400">
                <Mail size={20} className="mt-1 text-[#0043ff]" />
                <span>contato@paqsec.com</span>
              </li>
              <li className="flex items-start gap-2 text-gray-400">
                <Phone size={20} className="mt-1 text-[#0043ff]" />
                <span>+244 XXX XXX XXX</span>
              </li>
              <li className="flex items-start gap-2 text-gray-400">
                <MapPin size={20} className="mt-1 text-[#0043ff]" />
                <span>{t('contact.location')}</span>
              </li>
            </ul>
            <div className="flex gap-4 mt-4">
              <a href="#" className="text-gray-400 hover:text-[#00AEFF] transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#00AEFF] transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#00AEFF] transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#0043ff]/20 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} PAQ SEC. {t('footer.rights')}</p>
        </div>
      </div>
    </footer>
  );
}