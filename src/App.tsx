import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { FerramentaPage } from './pages/FerramentaPage';
import { ServicosPage } from './pages/ServicosPage';
import { TreinamentoPage } from './pages/TreinamentoPage';
import { BlogPage } from './pages/BlogPage';
import { SobrePage } from './pages/SobrePage';
import { ContactoPage } from './pages/ContactoPage';

export default function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="min-h-screen bg-black">
          <Navigation />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/ferramenta" element={<FerramentaPage />} />
            <Route path="/servicos" element={<ServicosPage />} />
            <Route path="/treinamento" element={<TreinamentoPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/sobre" element={<SobrePage />} />
            <Route path="/contacto" element={<ContactoPage />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </LanguageProvider>
  );
}