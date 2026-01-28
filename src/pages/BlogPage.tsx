import { useState } from 'react';
import { Calendar, Clock, ArrowRight, Tag, Search } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

type BlogPost = {
  id: number;
  category: string;
  categoryColor: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
  author: string;
};

const blogPosts: BlogPost[] = [
  {
    id: 1,
    category: 'BLOG',
    categoryColor: '#0043ff',
    title: 'Como ler um relatório de violação de dados',
    excerpt: 'Aprenda a interpretar relatórios técnicos e identificar riscos para a sua empresa.',
    image: 'https://images.unsplash.com/photo-1528260249572-a56fc30084ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9nJTIwd3JpdGluZyUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzY0Njk4Nzc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    date: '28 Nov 2024',
    readTime: '5 min',
    author: 'Equipa PAQSEC',
  },
  {
    id: 2,
    category: 'DRP',
    categoryColor: '#EE1216',
    title: 'Typosquatting: proteja a sua marca',
    excerpt: 'Descubra como hackers exploram domínios parecidos e como se defender.',
    image: 'https://images.unsplash.com/photo-1580077910645-a6fd54032e15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlciUyMHRocmVhdCUyMHJlcG9ydHxlbnwxfHx8fDE3NjQ2OTg3Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    date: '25 Nov 2024',
    readTime: '7 min',
    author: 'João Mendes',
  },
  {
    id: 3,
    category: 'FORMAÇÃO',
    categoryColor: '#00AEFF',
    title: 'K-Anonymity: verificar palavras-passe com privacidade',
    excerpt: 'Veja como verificar credenciais comprometidas sem expor dados pessoais.',
    image: 'https://images.unsplash.com/photo-1630568002650-3ee79302fda5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWN1cml0eSUyMHByaXZhY3klMjBkYXRhfGVufDF8fHx8MTc2NDY5ODc3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    date: '20 Nov 2024',
    readTime: '6 min',
    author: 'Ana Silva',
  },
  {
    id: 4,
    category: 'BLOG',
    categoryColor: '#0043ff',
    title: 'Ransomware em 2024: tendências e prevenção',
    excerpt: 'As últimas táticas de ransomware e como proteger sua organização.',
    image: 'https://images.unsplash.com/photo-1760199789463-b523db55dd8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwZGlnaXRhbCUyMG5ldHdvcmt8ZW58MXx8fHwxNzY0NjMwMzc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    date: '15 Nov 2024',
    readTime: '10 min',
    author: 'Carlos Santos',
  },
  {
    id: 5,
    category: 'DRP',
    categoryColor: '#EE1216',
    title: 'Dark Web Monitoring: por que é essencial',
    excerpt: 'Como o monitoramento da dark web pode prevenir ataques antes que aconteçam.',
    image: 'https://images.unsplash.com/photo-1708807472445-d33589e6b090?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aHJlYXQlMjBpbnRlbGxpZ2VuY2UlMjBtb25pdG9yaW5nfGVufDF8fHx8MTc2NDY5NzQ3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    date: '10 Nov 2024',
    readTime: '8 min',
    author: 'Equipa PAQSEC',
  },
  {
    id: 6,
    category: 'FORMAÇÃO',
    categoryColor: '#00AEFF',
    title: 'Phishing: reconhecer e prevenir ataques',
    excerpt: 'Guia completo sobre os tipos de phishing e como treinar sua equipa.',
    image: 'https://images.unsplash.com/photo-1763656445798-7ed72eda7aaf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWN1cml0eSUyMHRyYWluaW5nJTIwdGVhbXxlbnwxfHx8fDE3NjQ2OTc0Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    date: '5 Nov 2024',
    readTime: '9 min',
    author: 'Maria Costa',
  },
];

const categories = ['Todos', 'BLOG', 'DRP', 'FORMAÇÃO'];

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === 'Todos' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-20 min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0029BB]/30 via-black to-black">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,67,255,0.15),transparent_70%)]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mb-6 text-white">
            Bem-vindo ao <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0043ff] to-[#00AEFF]">Blog</span>
          </h1>

          <p className="text-gray-300 text-lg max-w-3xl mx-auto mb-12">
            Conteúdo exclusivo sobre segurança digital, ameaças e melhores práticas.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
              <input
                type="text"
                placeholder="Pesquisar artigos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-[#0029BB]/20 border border-[#0043ff]/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#00AEFF] transition-colors"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8 bg-black border-b border-[#0043ff]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-[#0043ff] to-[#00AEFF] text-white'
                    : 'bg-[#0029BB]/20 text-gray-400 hover:bg-[#0029BB]/30 border border-[#0043ff]/20'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-gradient-to-b from-black to-[#0029BB]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400">Nenhum artigo encontrado.</p>
            </div>
          ) : (
            <>
              {/* Featured Post */}
              <div className="mb-16">
                <div className="grid lg:grid-cols-2 gap-8 items-center p-8 bg-gradient-to-br from-[#0029BB]/20 to-black border border-[#0043ff]/30 rounded-xl overflow-hidden group hover:border-[#00AEFF]/50 transition-all duration-300">
                  <div className="relative h-[400px] rounded-lg overflow-hidden">
                    <ImageWithFallback
                      src={filteredPosts[0].image}
                      alt={filteredPosts[0].title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  </div>

                  <div className="space-y-4">
                    <div className="inline-block px-3 py-1 rounded-full text-sm" style={{ backgroundColor: `${filteredPosts[0].categoryColor}20`, color: filteredPosts[0].categoryColor }}>
                      {filteredPosts[0].category}
                    </div>

                    <h2 className="text-white group-hover:text-[#00AEFF] transition-colors">
                      {filteredPosts[0].title}
                    </h2>

                    <p className="text-gray-400 leading-relaxed">
                      {filteredPosts[0].excerpt}
                    </p>

                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        <span>{filteredPosts[0].date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock size={16} />
                        <span>{filteredPosts[0].readTime} de leitura</span>
                      </div>
                    </div>

                    <button className="inline-flex items-center gap-2 text-[#00AEFF] hover:gap-4 transition-all">
                      Ler artigo
                      <ArrowRight size={20} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Other Posts */}
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.slice(1).map((post) => (
                  <article
                    key={post.id}
                    className="group bg-gradient-to-br from-[#0029BB]/20 to-black border border-[#0043ff]/20 rounded-xl overflow-hidden hover:border-[#00AEFF]/50 transition-all duration-300"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <ImageWithFallback
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                      
                      <div className="absolute top-4 left-4">
                        <span
                          className="inline-block px-3 py-1 rounded-full text-sm"
                          style={{ backgroundColor: `${post.categoryColor}20`, color: post.categoryColor }}
                        >
                          {post.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 space-y-4">
                      <h3 className="text-white group-hover:text-[#00AEFF] transition-colors">
                        {post.title}
                      </h3>

                      <p className="text-gray-400 text-sm line-clamp-3">
                        {post.excerpt}
                      </p>

                      <div className="flex items-center gap-4 text-xs text-gray-500 pt-4 border-t border-[#0043ff]/20">
                        <div className="flex items-center gap-2">
                          <Calendar size={14} />
                          <span>{post.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock size={14} />
                          <span>{post.readTime}</span>
                        </div>
                      </div>

                      <button className="inline-flex items-center gap-2 text-[#00AEFF] hover:gap-4 transition-all text-sm">
                        Ler artigo
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}

          {/* Load More */}
          {filteredPosts.length > 0 && (
            <div className="text-center mt-16">
              <button className="px-8 py-4 bg-transparent border-2 border-[#0043ff] text-white rounded-lg hover:bg-[#0043ff]/10 hover:border-[#00AEFF] transition-all duration-300">
                Carregar Mais Artigos
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-br from-[#0043ff] via-[#0029BB] to-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-6 text-white">
            Receba Insights de Segurança
          </h2>
          <p className="text-gray-200 mb-8">
            Subscreva a nossa newsletter e receba as últimas notícias sobre cibersegurança diretamente no seu email.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="seu@email.com"
              className="flex-1 px-6 py-4 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-white/40 transition-colors backdrop-blur-sm"
            />
            <button className="px-8 py-4 bg-white text-[#0043ff] rounded-lg hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all duration-300">
              Subscrever
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
