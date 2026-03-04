import { Shield, Clock, FileText, Home, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
    {
        icon: <Shield className="w-8 h-8 text-eggshell" />,
        title: "Representación Jurídica",
        description: "Garantizamos que el proceso cumpla la normativa procesal ante los tribunales, actuando como escudo y nexo vital."
    },
    {
        icon: <Clock className="w-8 h-8 text-eggshell" />,
        title: "Control de Plazos",
        description: "Vigilancia milimétrica. Revisión y presentación oportuna, agilizando todas las comunicaciones y traslados intraprocesales."
    },
    {
        icon: <FileText className="w-8 h-8 text-eggshell" />,
        title: "Exhortos y Mandamientos",
        description: "Cumplimentación proactiva ante Registros, Notarías y Administraciones para evitar cuellos de botella."
    },
    {
        icon: <Home className="w-8 h-8 text-eggshell" />,
        title: "Lanzamientos y Embargos",
        description: "Ejecución material sobre el terreno. Asistencia táctica gestionando desalojos y recuperaciones con máxima contundencia."
    }
];

export default function ServicesGrid() {
    return (
        <section id="servicios" className="py-24 md:py-32 bg-ink-black text-eggshell relative overflow-hidden">
            {/* Background texture element breaking the grid */}
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-slate/10 blur-[100px] rounded-full"></div>

            <div className="container mx-auto px-6 lg:px-12 relative z-10 w-full">

                <div className="flex flex-col xl:flex-row gap-16 xl:gap-24 items-start w-full">

                    {/* Massive Typography Left Column */}
                    <div className="xl:w-5/12 sticky top-32">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            <span className="text-dusty-denim font-medium tracking-widest uppercase text-sm mb-6 block border-l-2 border-dusty-denim pl-4">
                                Praxis Procesal
                            </span>

                            <h2 className="text-[3.5rem] sm:text-[4.5rem] lg:text-[5.5rem] font-bold tracking-tighter leading-[0.9] mb-8 uppercase">
                                Áreas <br />
                                <span className="text-blue-slate italic font-serif lowercase font-light ml-8 block mt-2">de</span>
                                Impacto.
                            </h2>

                            <p className="text-eggshell/60 text-lg md:text-xl leading-relaxed font-light mb-10 max-w-md">
                                Reemplazamos el conformismo por una gestión proactiva. Nuestra firma interviene en las fases críticas para asegurar que cada instrucción del Letrado se convierta en resolución judicial.
                            </p>

                            <a href="#contacto" className="hidden xl:inline-flex items-center gap-4 text-eggshell hover:text-dusty-denim transition-colors font-bold uppercase tracking-widest text-sm group">
                                Solicitar Presupuesto
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                            </a>
                        </motion.div>
                    </div>

                    {/* Staggered Grid Right Column */}
                    <div className="xl:w-7/12 w-full">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                            {services.map((service, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
                                    className={`bg-deep-space/50 p-8 sm:p-10 border border-blue-slate/10 hover:border-dusty-denim/40 hover:bg-deep-space transition-all duration-500 group ${index % 2 !== 0 ? 'md:mt-16' : ''}`}
                                >
                                    <div className="mb-8 p-4 bg-ink-black rounded-sm inline-block shadow-lg border border-white/5 group-hover:-translate-y-2 transition-transform duration-500">
                                        {service.icon}
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">{service.title}</h3>
                                    <p className="text-eggshell/70 leading-relaxed font-light text-lg">
                                        {service.description}
                                    </p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Mobile/Tablet CTA */}
                        <motion.div
                            className="mt-16 xl:hidden"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                        >
                            <a href="#contacto" className="inline-flex items-center gap-4 text-eggshell hover:text-dusty-denim transition-colors font-bold uppercase tracking-widest text-sm group">
                                Solicitar Presupuesto
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                            </a>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
}
