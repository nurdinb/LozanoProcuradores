import { MapPin, Phone, Mail } from 'lucide-react';
import Logo from './Logo.tsx';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer id="contacto" className="bg-ink-black pt-20 pb-10 text-eggshell">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-3 mb-6">
                            <Logo className="w-10 h-10 text-eggshell" />
                            <span className="text-xl font-bold tracking-tight text-eggshell uppercase">Lozano <span className="font-light text-eggshell/80">Procuradores</span></span>
                        </div>
                        <p className="text-eggshell/60 mb-6 leading-relaxed">
                            Despacho de postulación procesal comprometido con la excelencia, agilidad y transparencia en los Juzgados de Ibiza.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white">Contacto</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-dusty-denim shrink-0 mt-0.5" />
                                <span className="text-eggshell/70">Avenida Ignacio Wallis, 21, Planta 2<br />Despacho 204, 07800 Eivissa, Islas Baleares</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-dusty-denim shrink-0" />
                                <a href="tel:+34616793396" className="text-eggshell/70 hover:text-dusty-denim transition-colors">616 79 33 96</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-dusty-denim shrink-0" />
                                <a href="mailto:sa.david.lozano@gmail.com" className="text-eggshell/70 hover:text-dusty-denim transition-colors">sa.david.lozano@gmail.com</a>
                            </li>
                        </ul>

                        {/* Redes Sociales */}
                        <div className="mt-8">
                            <h4 className="text-sm font-bold mb-4 text-white uppercase tracking-widest">Connect</h4>
                            <div className="flex gap-4">
                                <a
                                    href="https://www.instagram.com/lozano_procuradores"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-full bg-deep-space flex items-center justify-center text-eggshell hover:bg-dusty-denim hover:text-ink-black transition-all duration-300"
                                    aria-label="Instagram de Lozano Procuradores"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
                                </a>
                                <a
                                    href="https://linkedin.com/in/david-lozano-portela-660221286"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-full bg-deep-space flex items-center justify-center text-eggshell hover:bg-dusty-denim hover:text-ink-black transition-all duration-300"
                                    aria-label="LinkedIn de David Lozano Portela"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
                                </a>
                            </div>
                        </div>
                    </div>

                    <div>
                        <div>
                            <h3 className="text-lg font-bold mb-4 uppercase tracking-wider text-white">Despacho</h3>
                            <ul className="space-y-3 font-light text-eggshell/70">
                                <li><Link to="/el-despacho" className="hover:text-dusty-denim transition-colors">Sobre Nosotros</Link></li>
                                <li><Link to="/servicios" className="hover:text-dusty-denim transition-colors">Servicios</Link></li>
                                <li><Link to="/bancos-y-seguros" className="hover:text-dusty-denim transition-colors">Bancos y Seguros</Link></li>
                                <li><Link to="/colegio-procuradores" className="hover:text-dusty-denim transition-colors">Ética y Colegiación</Link></li>
                                <li><Link to="/ministerio-justicia" className="hover:text-dusty-denim transition-colors">Recursos Procesales</Link></li>
                            </ul>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white">Información Legal</h4>
                        <ul className="space-y-3">
                            <li><span className="text-eggshell/70">Colegiado Nº: <strong className="text-eggshell">351</strong></span></li>
                            <li><span className="text-eggshell/70">Ilustre Colegio de Procuradores de Baleares</span></li>
                            <li className="pt-4"><Link to="/legal" className="text-eggshell/50 hover:text-eggshell text-sm transition-colors">Aviso Legal</Link></li>
                            <li><Link to="/legal" className="text-eggshell/50 hover:text-eggshell text-sm transition-colors">Política de Privacidad</Link></li>
                            <li><Link to="/legal" className="text-eggshell/50 hover:text-eggshell text-sm transition-colors">Política de Cookies</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-eggshell/10 flex flex-col items-center justify-between gap-6 relative">
                    {/* Copyright & Legal */}
                    <div className="flex flex-col md:flex-row items-center gap-6 w-full justify-between">
                        <p className="text-eggshell/40 text-sm">
                            © {new Date().getFullYear()} Lozano Procuradores. Todos los derechos reservados.
                        </p>
                        <div className="flex gap-6 text-sm text-eggshell/40">
                            <Link to="/legal" className="hover:text-eggshell transition-colors">Aviso legal</Link>
                            <Link to="/legal" className="hover:text-eggshell transition-colors">Privacidad</Link>
                        </div>
                    </div>

                    {/* Developer Credit - High Concept */}
                    <div className="w-full flex justify-center mt-4">
                        <a
                            href="https://nubastudios.es"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center gap-3 px-6 py-2 rounded-full border border-white/5 bg-white/5 hover:bg-white/10 transition-all duration-300"
                        >
                            <span className="text-xs text-eggshell/50 font-light tracking-widest uppercase">
                                Diseño y Desarrollo de Alta Fricción por
                            </span>
                            <strong className="text-sm font-bold text-eggshell group-hover:text-dusty-denim transition-colors flex items-center gap-1">
                                Nuba Studios
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg>
                            </strong>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
