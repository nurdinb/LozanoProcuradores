import { motion, type Variants } from 'framer-motion';
import { ShieldCheck, ExternalLink } from 'lucide-react';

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
        <div className="bg-zinc-900 min-h-screen text-white overflow-hidden pt-24 selection:bg-gold/30">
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
                        <ShieldCheck className="w-10 h-10 text-gold" strokeWidth={1.5} />
                        <h2 className="text-xl md:text-2xl font-light tracking-widest uppercase text-zinc-400">
                            Legitimidad y Ética
                        </h2>
                    </motion.div>

                    {/* Giant Typography */}
                    <motion.h1
                        className="text-5xl md:text-7xl lg:text-8xl xl:text-[7rem] font-bold tracking-tighter mb-16 leading-[0.9] uppercase"
                        variants={itemVariants}
                    >
                        Avalados<br />por la<br />
                        <span className="text-zinc-500">Excelencia<br />Colegial.</span>
                    </motion.h1>

                    <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">

                        {/* Context Text */}
                        <motion.p
                            className="text-2xl md:text-3xl font-light text-zinc-300 leading-snug w-full lg:w-1/2"
                            variants={itemVariants}
                        >
                            Actuamos bajo el estricto código deontológico del <span className="font-medium text-white">Ilustre Colegio de Procuradores de las Islas Baleares (ICPIB)</span>. Garantizamos transparencia total y máxima exigencia profesional en cada actuación procesal encomendada.
                        </motion.p>

                        {/* The Badge Block */}
                        <motion.div
                            className="w-full lg:w-1/2 bg-zinc-800/50 border border-zinc-700 p-12 lg:p-16 flex flex-col gap-12"
                            variants={itemVariants}
                        >
                            <div>
                                <span className="text-zinc-500 text-sm font-bold tracking-widest uppercase block mb-4">
                                    Registro Oficial
                                </span>
                                <span className="text-7xl md:text-8xl font-black tracking-tighter text-gold">
                                    Nº 351
                                </span>
                                <h3 className="text-3xl font-bold mt-4">Colegiado Ejerciente</h3>
                            </div>

                            {/* Call to Action Button */}
                            <a
                                href="#"
                                className="group flex items-center justify-between w-full md:w-max gap-8 px-8 py-5 border-2 border-zinc-600 hover:border-gold hover:text-gold transition-colors"
                            >
                                <span className="text-lg font-bold tracking-wider uppercase">Verificar Colegiación</span>
                                <ExternalLink className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </a>
                        </motion.div>

                    </div>

                </motion.div>
            </section>
        </div>
    );
}
