import { useLanguage } from '../contexts/LanguageContext';
import { Globe } from 'lucide-react';

export function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      aria-label="Toggle language"
      className="
        inline-flex items-center gap-2
        px-3 py-1.5
        rounded-full
        bg-[#1e1e1e]
        border border-white/10
        text-sm font-medium text-white
        hover:bg-white/10
        transition-all duration-200
      "
    >
      {/* Globe Icon */}
      <Globe size={14} className="opacity-80" />

      {/* Language Label */}
      <span className="uppercase">
        {language}
      </span>
    </button>
  );
}
