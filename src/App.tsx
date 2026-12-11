import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Store from './pages/Store';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import { PageMetadata } from './components/PageMetadata';

const Experimentar = lazy(() => import('./pages/experimentar/Experimentar'));


function App() {
  return (
    <Router>
      <PageMetadata />
      <Routes>
        <Route path="/admin" element={<Admin />} />
        <Route path="/*" element={
          <div className="flex flex-col min-h-screen bg-gray-50">
            <Header />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/servicos" element={<Services />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/loja" element={<Store />} />
                <Route path="/experimentar" element={
                  <Suspense fallback={<p className="px-6 py-12" role="status">Carregando simulador…</p>}>
                    <Experimentar />
                  </Suspense>
                } />
                <Route path="/contato" element={<Contact />} />
              </Routes>
            </main>
            <Footer />
          </div>
        } />
      </Routes>
    </Router>
  );
}

export default App;
