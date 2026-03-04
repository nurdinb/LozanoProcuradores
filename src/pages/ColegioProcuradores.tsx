import { motion, type Variants } from 'framer-motion';
import { ShieldCheck, ExternalLink } from 'lucide-react';
import SEO from '../components/SEO';

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

export default function ColegioProcuradores() {
    return (
        <div className="bg-deep-space min-h-screen text-eggshell overflow-hidden pt-24 selection:bg-blue-slate/50">
            <SEO
                title="Ética y Colegiación — ICPIB nº 351"
                description="Procurador colegiado nº 351 en el Ilustre Colegio de Procuradores de las Islas Baleares. Transparencia, deontología y excelencia profesional."
                path="/colegio-procuradores"
            />
            <section className="px-6 md:px-12 lg:px-24 py-32 flex flex-col justify-center min-h-[80vh]">

                <motion.div
                    className="max-w-5xl mx-auto w-full"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {/* Subtle Institutional Header */}
                    <motion.div variants={itemVariants} className="flex items-center gap-4 mb-12">
                        <ShieldCheck className="w-10 h-10 text-dusty-denim" strokeWidth={1.5} />
                        <h2 className="text-xl md:text-2xl font-light tracking-widest uppercase text-blue-slate">
                            Legitimidad y Ética
                        </h2>
                    </motion.div>

                    {/* Giant Typography */}
                    <motion.h1
                        className="text-5xl md:text-7xl lg:text-8xl xl:text-[7rem] font-bold tracking-tighter mb-16 leading-[0.9] uppercase"
                        variants={itemVariants}
                    >
                        Avalados<br />por la<br />
                        <span className="text-dusty-denim">Excelencia<br />Colegial.</span>
                    </motion.h1>

                    <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">

                        {/* Context Text */}
                        <motion.p
                            className="text-2xl md:text-3xl font-light text-eggshell/80 leading-snug w-full lg:w-1/2"
                            variants={itemVariants}
                        >
                            Pertenecer al Ilustre Colegio de Procuradores de las Islas Baleares no es un mero trámite; es el compromiso absoluto con un código deontológico estricto que rige cada una de nuestras actuaciones procesales.
                        </motion.p>

                        {/* Data Card */}
                        <motion.div
                            className="w-full lg:w-1/2 bg-ink-black/20 border border-blue-slate/20 p-10 lg:p-12 hover:border-blue-slate/50 transition-colors duration-500"
                            variants={itemVariants}
                        >
                            <div className="mb-8">
                                <span className="text-dusty-denim text-sm uppercase tracking-widest font-semibold block mb-2">Procurador Colegiado</span>
                                <span className="text-3xl font-light">David Lozano Portela</span>
                            </div>

                            <div className="grid grid-cols-2 gap-8 mb-10">
                                <div>
                                    <span className="text-blue-slate text-sm uppercase tracking-widest block mb-1">Nº Colegiado</span>
                                    <span className="text-xl font-bold text-eggshell">351</span>
                                </div>
                                <div>
                                    <span className="text-blue-slate text-sm uppercase tracking-widest block mb-1">Entidad</span>
                                    <span className="text-xl font-bold text-eggshell">ICPIB</span>
                                </div>
                            </div>

                            <a
                                href="https://www.procuradoresbaleares.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-dusty-denim hover:text-eggshell transition-colors font-medium border-b border-dusty-denim/30 hover:border-eggshell pb-1"
                            >
                                Verificar en el Colegio Oficial
                                <ExternalLink className="w-4 h-4" />
                            </a>
                        </motion.div>
                    </div>

                </motion.div>
            </section>
        </div>
    );
}
