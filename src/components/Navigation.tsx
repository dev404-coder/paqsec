import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { LanguageToggle } from './LanguageToggle';
import logo from 'figma:asset/logo_paqsec.png';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { t } = useLanguage();

  const menuItems = [
    { label: t('nav.home'), path: '/' },
    { label: t('nav.tool'), path: '/ferramenta' },
    { label: t('nav.about'), path: '/sobre' },
    { label: t('nav.services'), path: '/servicos' },
    { label: t('nav.training'), path: '/treinamento' },
    { label: t('nav.blog'), path: '/blog' },
    { label: t('nav.contact'), path: '/contacto' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-[#0043ff]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img src={logo} alt="PAQ SEC" className="h-12" />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-3 py-2 transition-colors ${
                  isActive(item.path)
                    ? 'text-[#00AEFF]'
                    : 'text-white hover:text-[#00AEFF]'
                }`}
              >
                {item.label}
                {isActive(item.path) && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#0043ff] to-[#00AEFF]" />
                )}
              </Link>
            ))}
            
            {/* Language Toggle */}
            <LanguageToggle />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white p-2"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden py-4 space-y-2 border-t border-[#0043ff]/20">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded transition-colors ${
                  isActive(item.path)
                    ? 'bg-[#0043ff]/20 text-[#00AEFF]'
                    : 'text-white hover:bg-[#0043ff]/10'
                }`}
              >
                {item.label}
              </Link>
            ))}
            
            {/* Language Toggle Mobile */}
            <div className="px-4 py-3">
              <LanguageToggle />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}