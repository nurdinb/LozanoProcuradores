import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo.tsx';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Determinar si estamos en una página oscura
    const isDarkPage = location.pathname === '/colegio-procuradores';
    const isDarkNav = isDarkPage && !isScrolled;

    const textColorClass = isDarkNav ? 'text-stone' : 'text-graphite';
    const textColorMutedClass = isDarkNav ? 'text-stone/80' : 'text-graphite/80';
    const logoColorClass = isDarkNav ? 'text-stone' : 'text-graphite';

    const contactButtonClass = isDarkNav
        ? "px-6 py-2.5 bg-stone text-graphite rounded-md hover:bg-gold transition-colors"
        : "px-6 py-2.5 bg-graphite text-stone rounded-md hover:bg-gold transition-colors";

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-stone/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center">
                <Link to="/" className="flex items-center gap-3">
                    <Logo className={`w-10 h-10 transition-colors duration-300 ${logoColorClass}`} />
                    <span className={`text-xl font-bold tracking-tight uppercase transition-colors duration-300 ${textColorClass}`}>Lozano <span className="font-light">Procuradores</span></span>
                </Link>

                {/* Desktop Menu */}
                <div className={`hidden md:flex items-center gap-8 font-medium transition-colors duration-300 ${textColorMutedClass}`}>
                    <Link to="/" className="hover:text-gold transition-colors">Inicio</Link>
                    <Link to="/el-despacho" className="hover:text-gold transition-colors">El Despacho</Link>
                    <Link to="/servicios" className="hover:text-gold transition-colors">Servicios</Link>
                    <Link to="/ministerio-justicia" className="hover:text-gold transition-colors">Recursos</Link>
                    <motion.a whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} href="/#contacto" className={contactButtonClass}>Contactar</motion.a>
                </div>

                {/* Mobile Toggle */}
                <button className={`md:hidden transition-colors duration-300 ${textColorClass}`} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-stone shadow-lg py-4 px-6 flex flex-col gap-4">
                    <Link to="/" className="text-graphite font-medium py-2" onClick={() => setIsMobileMenuOpen(false)}>Inicio</Link>
                    <Link to="/el-despacho" className="text-graphite font-medium py-2" onClick={() => setIsMobileMenuOpen(false)}>El Despacho</Link>
                    <Link to="/servicios" className="text-graphite font-medium py-2" onClick={() => setIsMobileMenuOpen(false)}>Servicios</Link>
                    <Link to="/ministerio-justicia" className="text-graphite font-medium py-2" onClick={() => setIsMobileMenuOpen(false)}>Recursos</Link>
                    <motion.a whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} href="/#contacto" className="text-stone bg-graphite font-medium py-2 text-center rounded-md mt-2" onClick={() => setIsMobileMenuOpen(false)}>Contactar</motion.a>
                </div>
            )}
        </nav>
    );
}
