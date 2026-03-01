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
import PageTransition from './components/PageTransition';
import Reviews from './components/Reviews';

function HomePage() {
  return (
    <PageTransition>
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
    <div className="font-sans min-h-screen selection:bg-gold/20 selection:text-graphite flex flex-col relative overflow-hidden">
      <Navbar />
      <div className="flex-grow flex flex-col items-center">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/servicios" element={<PageTransition><Services /></PageTransition>} />
            <Route path="/el-despacho" element={<PageTransition><ElDespacho /></PageTransition>} />
            <Route path="/colegio-procuradores" element={<PageTransition><ColegioProcuradores /></PageTransition>} />
            <Route path="/ministerio-justicia" element={<PageTransition><MinisterioJusticia /></PageTransition>} />
            <Route path="/legal" element={<PageTransition><Legal /></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </div>
      <Footer />
    </div>
  );
}

export default App;
