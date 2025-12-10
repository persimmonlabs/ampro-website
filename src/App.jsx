import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import {
  HomePage,
  AboutPage,
  StructurePage,
  DirectoratesPage,
  BenefitsPage,
  GuidesPage,
  NewsPage,
  EthicsPage,
  GRVPage,
  ContactPage,
  AssociatePage,
} from './pages';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// 404 Page Component
function NotFoundPage() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center px-6">
        <h1 className="text-9xl font-black tracking-tighter text-yellow-400">404</h1>
        <h2 className="text-4xl font-black tracking-tighter mt-4 mb-6">
          Página não encontrada
        </h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          A página que você está procurando não existe ou foi movida.
        </p>
        <a
          href="/"
          className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 font-bold uppercase tracking-widest hover:bg-yellow-400 hover:text-black transition-colors border-2 border-black"
        >
          Voltar ao Início
        </a>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* Home */}
        <Route path="/" element={<HomePage />} />

        {/* Institutional */}
        <Route path="/sobre" element={<AboutPage />} />
        <Route path="/sobre-a-ampro" element={<AboutPage />} />
        <Route path="/estrutura-organizacional" element={<StructurePage />} />
        <Route path="/diretorias-setoriais" element={<DirectoratesPage />} />
        <Route path="/codigo-de-etica" element={<EthicsPage />} />
        <Route path="/grv" element={<GRVPage />} />

        {/* Membership */}
        <Route path="/beneficios" element={<BenefitsPage />} />
        <Route path="/clube-de-beneficios" element={<BenefitsPage />} />
        <Route path="/associe-se" element={<AssociatePage />} />
        <Route path="/associese" element={<AssociatePage />} />

        {/* Resources */}
        <Route path="/guias-e-referenciais" element={<GuidesPage />} />

        {/* News */}
        <Route path="/noticias" element={<NewsPage />} />
        <Route path="/noticias/*" element={<NewsPage />} />

        {/* Contact */}
        <Route path="/contato" element={<ContactPage />} />

        {/* Placeholder routes - redirect to relevant pages */}
        <Route path="/estatuto-social" element={<GuidesPage />} />
        <Route path="/nossos-associados" element={<AboutPage />} />
        <Route path="/agenda" element={<NewsPage />} />
        <Route path="/denunciemais" element={<EthicsPage />} />
        <Route path="/perse" element={<NewsPage />} />

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  );
}

export default App;
