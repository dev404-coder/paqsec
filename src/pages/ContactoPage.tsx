import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export function ContactoPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribing, setIsSubscribing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    alert('Mensagem enviada com sucesso! Entraremos em contacto em breve.');
    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribing(true);
    
    // Simulate subscription
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    alert('Obrigado por subscrever! Você receberá nossas atualizações.');
    setNewsletterEmail('');
    setIsSubscribing(false);
  };

  return (
    <div className="pt-20 min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0043ff]/30 via-[#0029BB]/10 to-black">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,67,255,0.15),transparent_70%)]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mb-6 text-white">
            Vamos trabalhar <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0043ff] to-[#00AEFF]">juntos</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Nossa equipe está pronta para ouvir sua necessidade e oferecer a melhor solução em segurança inteligente.
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-20 bg-gradient-to-b from-black to-[#0029BB]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="mb-8 text-white">
                  Informações de Contacto
                </h2>

                <div className="space-y-6">
                  {/* Email */}
                  <div className="group flex items-start gap-4 p-6 bg-gradient-to-br from-[#0029BB]/20 to-black border border-[#0043ff]/20 rounded-xl hover:border-[#00AEFF]/50 transition-all duration-300">
                    <div className="p-3 bg-gradient-to-br from-[#0043ff]/20 to-[#00AEFF]/10 rounded-lg group-hover:scale-110 transition-transform duration-300">
                      <Mail size={24} className="text-[#00AEFF]" />
                    </div>
                    <div>
                      <h3 className="text-white mb-2">Email Us</h3>
                      <a href="mailto:contato@paqsec.com" className="text-gray-400 hover:text-[#00AEFF] transition-colors">
                        contato@paqsec.com
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="group flex items-start gap-4 p-6 bg-gradient-to-br from-[#0029BB]/20 to-black border border-[#0043ff]/20 rounded-xl hover:border-[#00AEFF]/50 transition-all duration-300">
                    <div className="p-3 bg-gradient-to-br from-[#0043ff]/20 to-[#00AEFF]/10 rounded-lg group-hover:scale-110 transition-transform duration-300">
                      <Phone size={24} className="text-[#00AEFF]" />
                    </div>
                    <div>
                      <h3 className="text-white mb-2">Phone Us</h3>
                      <a href="tel:+244934031737" className="text-gray-400 hover:text-[#00AEFF] transition-colors">
                        +244 934 031 737
                      </a>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="group flex items-start gap-4 p-6 bg-gradient-to-br from-[#0029BB]/20 to-black border border-[#0043ff]/20 rounded-xl hover:border-[#00AEFF]/50 transition-all duration-300">
                    <div className="p-3 bg-gradient-to-br from-[#0043ff]/20 to-[#00AEFF]/10 rounded-lg group-hover:scale-110 transition-transform duration-300">
                      <MapPin size={24} className="text-[#00AEFF]" />
                    </div>
                    <div>
                      <h3 className="text-white mb-2">Visit Us</h3>
                      <p className="text-gray-400">
                        Sagrada Esperança, Luanda-Angola
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="p-6 bg-gradient-to-br from-[#0029BB]/10 to-transparent border border-[#0043ff]/20 rounded-xl">
                <h3 className="text-white mb-4">Siga-nos:</h3>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="p-3 bg-[#0043ff]/10 border border-[#0043ff]/30 rounded-lg hover:bg-[#0043ff]/20 hover:border-[#00AEFF]/50 transition-all group"
                  >
                    <Facebook size={24} className="text-gray-400 group-hover:text-[#00AEFF] transition-colors" />
                  </a>
                  <a
                    href="#"
                    className="p-3 bg-[#0043ff]/10 border border-[#0043ff]/30 rounded-lg hover:bg-[#0043ff]/20 hover:border-[#00AEFF]/50 transition-all group"
                  >
                    <Twitter size={24} className="text-gray-400 group-hover:text-[#00AEFF] transition-colors" />
                  </a>
                  <a
                    href="#"
                    className="p-3 bg-[#0043ff]/10 border border-[#0043ff]/30 rounded-lg hover:bg-[#0043ff]/20 hover:border-[#00AEFF]/50 transition-all group"
                  >
                    <Instagram size={24} className="text-gray-400 group-hover:text-[#00AEFF] transition-colors" />
                  </a>
                  <a
                    href="#"
                    className="p-3 bg-[#0043ff]/10 border border-[#0043ff]/30 rounded-lg hover:bg-[#0043ff]/20 hover:border-[#00AEFF]/50 transition-all group"
                  >
                    <Linkedin size={24} className="text-gray-400 group-hover:text-[#00AEFF] transition-colors" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="relative p-8 bg-gradient-to-br from-[#0029BB]/20 to-black border border-[#0043ff]/30 rounded-xl">
              <h2 className="mb-6 text-white">
                Envie sua Mensagem
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-gray-300 mb-2">
                    Seu nome
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-[#0029BB]/20 border border-[#0043ff]/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#00AEFF] transition-colors"
                    placeholder="Nome completo"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-gray-300 mb-2">
                    Seu email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full px-4 py-3 bg-[#0029BB]/20 border border-[#0043ff]/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#00AEFF] transition-colors"
                    placeholder="seu@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-gray-300 mb-2">
                    Sua mensagem
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-[#0029BB]/20 border border-[#0043ff]/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#00AEFF] transition-colors resize-none"
                    placeholder="Descreva sua necessidade ou pergunta..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-[#0043ff] to-[#00AEFF] text-white rounded-lg hover:shadow-[0_0_40px_rgba(0,174,255,0.5)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      Enviar
                      <Send size={20} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative h-[400px] rounded-xl overflow-hidden border border-[#0043ff]/30">
            {/* Placeholder for map - You can integrate Google Maps or another map service */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0029BB]/40 to-black flex items-center justify-center">
              <div className="text-center">
                <MapPin size={64} className="text-[#00AEFF] mx-auto mb-4" />
                <h3 className="text-white mb-2">Sagrada Esperança</h3>
                <p className="text-gray-400">Luanda, Angola</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0043ff] via-[#0029BB] to-black">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(0,174,255,0.2),transparent_50%)]" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="mb-4 text-white">
              Subscreva para atualizações
            </h2>
            <p className="text-gray-200">
              Receba as últimas notícias e insights sobre cibersegurança
            </p>
          </div>

          <form onSubmit={handleNewsletterSubmit} className="max-w-xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-white/40 transition-colors backdrop-blur-sm"
              />
              <button
                type="submit"
                disabled={isSubscribing}
                className="px-8 py-4 bg-white text-[#0043ff] rounded-lg hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubscribing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-[#0043ff]/30 border-t-[#0043ff] rounded-full animate-spin" />
                    Subscrevendo...
                  </>
                ) : (
                  'Subscreva'
                )}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
