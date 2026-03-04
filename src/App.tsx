import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesGrid from './components/ServicesGrid';
import SEOHighlights from './components/SEOHighlights';
import About from './components/About';
import Footer from './components/Footer';
import Services from './pages/Services';
import ElDespacho from './pages/ElDespacho';
import ColegioProcuradores from './pages/ColegioProcuradores';
import MinisterioJusticia from './pages/MinisterioJusticia';
import Legal from './pages/Legal';
import BancosSeguros from './pages/BancosSeguros.tsx';
import PageTransition from './components/PageTransition';
import Reviews from './components/Reviews';
import SEO from './components/SEO';

function HomePage() {
  return (
    <PageTransition>
      <SEO
        title="Procurador en Ibiza y Formentera"
        description="Lozano Procuradores: representación procesal premium en Ibiza y Baleares. Control absoluto de plazos, notificaciones y tramitación procesal para direcciones letradas exigentes."
        path="/"
      />
      <Hero />
      <ServicesGrid />
      <SEOHighlights />
      <About />
      <Reviews />
    </PageTransition>
  );
}

function App() {
  const location = useLocation();

  return (
    <div className="font-sans min-h-screen selection:bg-blue-slate/20 selection:text-ink-black flex flex-col relative overflow-hidden bg-eggshell text-ink-black">
      <Navbar />
      <main className="flex-grow flex flex-col items-center">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/servicios" element={<PageTransition><Services /></PageTransition>} />
            <Route path="/el-despacho" element={<PageTransition><ElDespacho /></PageTransition>} />
            <Route path="/colegio-procuradores" element={<PageTransition><ColegioProcuradores /></PageTransition>} />
            <Route path="/ministerio-justicia" element={<PageTransition><MinisterioJusticia /></PageTransition>} />
            <Route path="/legal" element={<PageTransition><Legal /></PageTransition>} />
            <Route path="/bancos-y-seguros" element={<PageTransition><BancosSeguros /></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

export default App;
