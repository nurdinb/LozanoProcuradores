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

                <div className="pt-8 border-t border-eggshell/10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-eggshell/40 text-sm">
                        © {new Date().getFullYear()} Lozano Procuradores. Todos los derechos reservados.
                    </p>
                    <div className="flex gap-6 text-sm text-eggshell/40">
                        <Link to="/legal" className="hover:text-eggshell transition-colors">Aviso legal</Link>
                        <Link to="/legal" className="hover:text-eggshell transition-colors">Privacidad</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
