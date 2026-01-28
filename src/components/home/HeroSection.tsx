import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { NeuralNetwork } from './NeuralNetwork';

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Neural Network Background */}
      <div className="absolute inset-0">
        <NeuralNetwork />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black/80" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black" />

      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,174,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,174,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />

      {/* Large Glowing Orb - Right Side */}
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-[#0043ff]/20 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/3" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-[#00AEFF]/10 rounded-full blur-[100px]" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-block">
              <div className="flex items-center gap-3 px-4 py-2 bg-[#0043ff]/10 border border-[#0043ff]/30 rounded-full backdrop-blur-sm">
                <div className="w-2 h-2 bg-[#00AEFF] rounded-full animate-pulse" />
                <span className="text-[#00AEFF] text-sm tracking-wider">{t('hero.badge')}</span>
              </div>
            </div>

            <h1 className="text-white leading-tight">
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-400">
                <span className="text-[#0043ff]">PAQSEC</span> {t('hero.title1')}
              </span>
              <span className="block mt-2">
                {t('hero.title2')}
              </span>
              <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-[#0043ff] via-[#00AEFF] to-[#0043ff]">
                {t('hero.title3')}
              </span>
              <span className="block">
                {t('hero.title4')}
              </span>
            </h1>

            <p className="text-gray-400 text-lg max-w-xl leading-relaxed">
              {t('hero.description')} <span className="text-[#00AEFF] font-medium">{t('hero.toolName')}</span>.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                to="/ferramenta"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#EE1216] text-white rounded-lg hover:bg-[#EE1216]/90 transition-all duration-300 hover:shadow-[0_0_40px_rgba(238,18,22,0.4)] hover:scale-105"
              >
                <span className="font-medium">{t('hero.ctaPrimary')}</span>
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </Link>

            </div>

          </div>

          {/* Right Side - Empty space for neural network visibility */}
          <div className="hidden lg:block relative h-[600px]">
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Animated rings */}
              <div className="relative w-96 h-96">
                <div className="absolute inset-0 border border-[#0043ff]/20 rounded-full animate-[ping_3s_ease-in-out_infinite]" />
                <div className="absolute inset-8 border border-[#00AEFF]/20 rounded-full animate-[ping_3s_ease-in-out_infinite_1s]" />
                <div className="absolute inset-16 border border-[#0043ff]/20 rounded-full animate-[ping_3s_ease-in-out_infinite_2s]" />
                
                {/* Center glow */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 bg-gradient-to-r from-[#0043ff] to-[#00AEFF] rounded-full blur-3xl opacity-50 animate-pulse" />
                </div>

                {/* Orbiting dots */}
                <div className="absolute inset-0 animate-[spin_20s_linear_infinite]">
                  <div className="absolute top-0 left-1/2 w-3 h-3 bg-[#00AEFF] rounded-full -translate-x-1/2 shadow-[0_0_20px_rgba(0,174,255,0.8)]" />
                </div>
                <div className="absolute inset-0 animate-[spin_15s_linear_infinite_reverse]">
                  <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-[#0043ff] rounded-full -translate-x-1/2 shadow-[0_0_15px_rgba(0,67,255,0.8)]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile version - simplified neural network preview */}
        <div className="lg:hidden mt-12 relative h-64 overflow-hidden rounded-2xl border border-white/10">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0043ff]/20 to-[#00AEFF]/10 backdrop-blur-sm" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-48 h-48">
              <div className="absolute inset-0 border border-[#0043ff]/30 rounded-full animate-ping" />
              <div className="absolute inset-4 border border-[#00AEFF]/30 rounded-full animate-ping" style={{ animationDelay: '0.5s' }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 bg-gradient-to-r from-[#0043ff] to-[#00AEFF] rounded-full blur-2xl opacity-60" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scanline effect */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,174,255,0.1)_2px,rgba(0,174,255,0.1)_4px)]" />
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />

      {/* Floating Particles */}
      <div className="absolute top-1/4 right-1/4 w-1 h-1 bg-[#00AEFF] rounded-full animate-ping" />
      <div className="absolute top-2/3 right-1/3 w-1 h-1 bg-[#0043ff] rounded-full animate-ping" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/4 w-1 h-1 bg-[#00AEFF] rounded-full animate-ping" style={{ animationDelay: '2s' }} />
    </section>
  );
}