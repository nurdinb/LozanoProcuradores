import { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo.tsx';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSpecialtiesOpen, setIsSpecialtiesOpen] = useState(false);
    const location = useLocation();
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close dropdown on click outside
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setIsSpecialtiesOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
        setIsSpecialtiesOpen(false);
    }, [location.pathname]);

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-eggshell/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
            <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center">
                <Link to="/" className="flex items-center gap-3">
                    <Logo className="w-10 h-10 text-ink-black transition-colors duration-300" />
                    <span className="text-xl font-bold tracking-tight uppercase transition-colors duration-300 text-ink-black">Lozano <span className="font-light">Procuradores</span></span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8 font-medium text-deep-space transition-colors duration-300">
                    <Link to="/" className="hover:text-blue-slate transition-colors">Inicio</Link>
                    <Link to="/el-despacho" className="hover:text-blue-slate transition-colors">El Despacho</Link>
                    <Link to="/servicios" className="hover:text-blue-slate transition-colors">Servicios</Link>

                    {/* Especialidades Dropdown */}
                    <div className="relative" ref={dropdownRef}>
                        <button
                            onClick={() => setIsSpecialtiesOpen(!isSpecialtiesOpen)}
                            className="flex items-center gap-1 hover:text-blue-slate transition-colors"
                        >
                            Especialidades
                            <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isSpecialtiesOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {isSpecialtiesOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.2 }}
                                className="absolute top-full left-0 mt-3 bg-white border border-zinc-200 shadow-xl rounded-md py-2 min-w-[220px]"
                            >
                                <Link
                                    to="/bancos-y-seguros"
                                    className="block px-5 py-3 text-ink-black hover:bg-eggshell hover:text-blue-slate transition-colors text-sm font-medium"
                                >
                                    Bancos y Seguros
                                </Link>
                                <Link
                                    to="/ministerio-justicia"
                                    className="block px-5 py-3 text-ink-black hover:bg-eggshell hover:text-blue-slate transition-colors text-sm font-medium"
                                >
                                    Recursos Procesales
                                </Link>
                            </motion.div>
                        )}
                    </div>

                    <motion.a whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} href="/#contacto" className="px-6 py-2.5 bg-ink-black text-eggshell rounded-md hover:bg-blue-slate transition-colors">Contactar</motion.a>
                </div>

                {/* Mobile Toggle */}
                <button className="md:hidden transition-colors duration-300 text-ink-black" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full bg-eggshell shadow-lg py-4 px-6 flex flex-col gap-4">
                    <Link to="/" className="text-ink-black font-medium py-2 hover:text-blue-slate">Inicio</Link>
                    <Link to="/el-despacho" className="text-ink-black font-medium py-2 hover:text-blue-slate">El Despacho</Link>
                    <Link to="/servicios" className="text-ink-black font-medium py-2 hover:text-blue-slate">Servicios</Link>

                    {/* Mobile Especialidades */}
                    <button
                        onClick={() => setIsSpecialtiesOpen(!isSpecialtiesOpen)}
                        className="text-ink-black font-medium py-2 text-left flex items-center gap-1 hover:text-blue-slate"
                    >
                        Especialidades
                        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isSpecialtiesOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isSpecialtiesOpen && (
                        <div className="pl-4 flex flex-col gap-2">
                            <Link to="/bancos-y-seguros" className="text-deep-space font-medium py-1.5 text-sm hover:text-blue-slate">
                                Bancos y Seguros
                            </Link>
                            <Link to="/ministerio-justicia" className="text-deep-space font-medium py-1.5 text-sm hover:text-blue-slate">
                                Recursos Procesales
                            </Link>
                        </div>
                    )}

                    <motion.a whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} href="/#contacto" className="text-eggshell bg-ink-black font-medium py-2 text-center rounded-md mt-2">Contactar</motion.a>
                </div>
            )}
        </nav>
    );
}
