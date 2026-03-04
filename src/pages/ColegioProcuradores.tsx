import { motion } from 'framer-motion';
import { ShieldCheck, BookOpen, AlertCircle } from 'lucide-react';
import SEO from '../components/SEO';

const principles = [
    {
        title: "Transparencia Absoluta",
        description: "Claridad total en la gestión de fondos y provisión de cuentas, informando al cliente y al letrado en cada paso del proceso.",
        icon: <BookOpen className="w-8 h-8 text-blue-slate" />
    },
    {
        title: "Dignidad Profesional",
        description: "Actuamos con el máximo respeto hacia los Tribunales, compañeros de profesión y justiciables, preservando el honor de la procura.",
        icon: <ShieldCheck className="w-8 h-8 text-blue-slate" />
    },
    {
        title: "Secreto y Confidencialidad",
        description: "Garantizamos la protección estricta de cualquier información o documentación derivada de la representación procesal.",
        icon: <AlertCircle className="w-8 h-8 text-blue-slate" />
    }
];

export default function ColegioProcuradores() {
    return (
        <div className="bg-eggshell min-h-screen text-ink-black overflow-hidden pt-24">
            <SEO
                title="Ética y Colegiación — ICPIB nº 351"
                description="Conoce los principios deontológicos y la información de colegiación del procurador David Lozano Portela en el Ilustre Colegio de Procuradores de Baleares."
                path="/colegio-procuradores"
            />

            {/* Hero Section */}
            <section className="px-6 md:px-12 lg:px-24 pt-20 pb-32 relative">
                <div className="absolute top-0 right-0 w-[40vw] h-[100%] bg-blue-slate/5 -skew-x-12 translate-x-24 hidden lg:block z-0"></div>
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-24 relative z-10">
                    <motion.div
                        className="lg:w-3/4"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="text-dusty-denim font-medium tracking-widest uppercase text-sm mb-6 block border-l-2 border-dusty-denim pl-4">
                            Ilustre Colegio de Procuradores (ICPIB)
                        </span>

                        <h1 className="text-[3.5rem] sm:text-[4.5rem] lg:text-[6rem] xl:text-[7.5rem] font-bold tracking-tighter mb-4 leading-[0.85] uppercase">
                            Garantía <br />
                            <span className="text-blue-slate italic font-serif lowercase font-light ml-[5%] block mt-2">Deontológica.</span>
                        </h1>
                    </motion.div>

                    <motion.div
                        className="lg:w-1/4 flex flex-col justify-end pb-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        <p className="text-xl font-light text-ink-black/80 leading-snug">
                            El ejercicio de la postulación procesal como un deber ético frente a la sociedad y la Justicia.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Colegiación Card using YLaw High-Contrast Block */}
            <section className="px-6 md:px-12 lg:px-24 pb-32">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        className="bg-ink-black text-eggshell p-12 md:p-20 relative overflow-hidden shadow-2xl"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-deep-space rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 opacity-50"></div>

                        <div className="flex flex-col md:flex-row gap-12 items-center justify-between relative z-10">
                            <div>
                                <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight uppercase">
                                    Identidad <span className="text-dusty-denim">Colegial.</span>
                                </h2>
                                <p className="text-xl font-light text-eggshell/70 max-w-2xl leading-relaxed mb-8">
                                    David Lozano Portela está inscrito como procurador ejerciente en el Ilustre Colegio de Procuradores de las Islas Baleares (ICPIB). Su actuación garantiza el sometimiento al Estatuto General de los Procuradores.
                                </p>
                            </div>

                            <div className="flex-shrink-0 text-center border-l border-white/10 md:pl-16 w-full md:w-auto mt-8 md:mt-0 pt-8 md:pt-0 border-t md:border-t-0">
                                <span className="text-dusty-denim font-bold tracking-widest uppercase text-xs mb-2 block">Número de Colegiado</span>
                                <span className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-white">351</span>
                                <span className="text-blue-slate font-bold tracking-widest uppercase text-xs mt-2 block">ICPIB - Eivissa</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Principios Staggered List */}
            <section className="px-6 md:px-12 lg:px-24 pb-32 bg-white pt-32 -mt-32 relative z-[-1]">
                <div className="max-w-7xl mx-auto pt-24">
                    <div className="text-center mb-24 max-w-3xl mx-auto">
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-ink-black uppercase leading-[0.9]">
                            Nuestra <span className="text-blue-slate">Ética.</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {principles.map((principle, index) => (
                            <motion.div
                                key={index}
                                className="bg-eggshell p-10 border border-ink-black/5 hover:border-dusty-denim/30 hover:-translate-y-2 transition-transform duration-500 shadow-xl"
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.6, delay: index * 0.15 }}
                            >
                                <div className="mb-8 p-4 bg-white rounded-full inline-block shadow-sm">
                                    {principle.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-ink-black mb-4 tracking-tight">{principle.title}</h3>
                                <p className="text-ink-black/70 font-light leading-relaxed text-lg">
                                    {principle.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
