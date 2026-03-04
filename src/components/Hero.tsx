import { motion, type Variants } from 'framer-motion';
import { Star, ArrowRight } from 'lucide-react';

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15
        }
    }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center pt-32 pb-16 overflow-hidden bg-eggshell">
            {/* Minimalist background textures */}
            <div className="absolute inset-0 bg-gradient-to-br from-eggshell to-eggshell/50 z-0"></div>
            <div className="absolute top-0 right-0 w-[40vw] h-[100vh] bg-blue-slate/5 -skew-x-12 translate-x-32 hidden lg:block -z-10"></div>
            <div className="absolute bottom-1/4 left-0 w-[30rem] h-[30rem] bg-dusty-denim/5 rounded-full blur-3xl -z-10 transform -translate-x-1/2"></div>

            <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10 w-full">

                <motion.div
                    className="w-full"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-50px" }}
                >
                    {/* Badge */}
                    <motion.div variants={itemVariants} className="mb-10 md:mb-16">
                        <span className="inline-flex items-center gap-2 px-4 py-2 bg-ink-black text-eggshell font-bold text-xs md:text-sm tracking-widest uppercase shadow-xl shadow-ink-black/10">
                            <span className="w-2.5 h-2.5 rounded-full bg-dusty-denim animate-pulse"></span>
                            Procurador Colegiado ICPIB nº 351
                        </span>
                    </motion.div>

                    {/* Giant Asymmetrical Typography - YLaw Style */}
                    <motion.h1
                        className="text-[4rem] sm:text-[5.5rem] md:text-[7rem] lg:text-[8rem] xl:text-[9.5rem] font-bold tracking-tighter mb-12 lg:mb-20 leading-[0.85] text-ink-black uppercase"
                        variants={itemVariants}
                    >
                        Agilidad<br />
                        <span className="text-blue-slate md:ml-[10%] xl:ml-[15%] block mt-2">Procesal.</span>
                        <span className="text-dusty-denim text-4xl sm:text-5xl md:text-6xl lg:text-7xl block mt-6 md:mt-8 tracking-tight font-light lowercase font-serif italic">en Ibiza y Formentera.</span>
                    </motion.h1>

                    {/* Content Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start relative w-full">

                        {/* Summary */}
                        <motion.div
                            className="lg:col-span-5 lg:col-start-1"
                            variants={itemVariants}
                        >
                            <p className="text-xl md:text-[1.35rem] text-ink-black/80 mb-10 leading-relaxed font-light">
                                Representación procesal con rigor balear. Referentes en la gestión integral de <strong className="font-semibold text-ink-black">todo tipo de procedimientos</strong> y en la ejecución masiva de <strong className="font-semibold text-ink-black">Bancos y Seguros</strong>.
                            </p>

                            <div className="flex items-center gap-6 pt-8 border-t border-ink-black/10">
                                <div className="flex -space-x-3">
                                    <div className="w-14 h-14 rounded-full border-2 border-eggshell bg-deep-space flex flex-col items-center justify-center text-white shadow-lg">
                                        <span className="text-xs font-bold">100%</span>
                                        <span className="text-[9px] uppercase tracking-tighter">Éxito</span>
                                    </div>
                                    <div className="w-14 h-14 rounded-full border-2 border-eggshell bg-blue-slate flex flex-col items-center justify-center text-white shadow-lg">
                                        <span className="text-xs font-bold">+5k</span>
                                        <span className="text-[9px] uppercase tracking-tighter">Exped.</span>
                                    </div>
                                </div>
                                <div className="flex flex-col">
                                    <div className="flex text-dusty-denim mb-1">
                                        {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-4 h-4 fill-current" />)}
                                    </div>
                                    <span className="text-sm font-medium text-ink-black/70">
                                        Despachos de abogados confían en nuestra eficacia.
                                    </span>
                                </div>
                            </div>
                        </motion.div>

                        {/* CTA Buttons - Pulled right and offset upwards for asymmetry */}
                        <motion.div
                            className="lg:col-span-4 lg:col-start-8 xl:col-start-9 flex flex-col gap-4 lg:-mt-12 relative z-20"
                            variants={itemVariants}
                        >
                            <motion.a
                                whileHover={{ scale: 1.02, x: 5 }}
                                whileTap={{ scale: 0.98 }}
                                href="mailto:infoprocurador@lozanoabogacia.com"
                                className="group flex items-center justify-between w-full p-6 sm:p-8 bg-ink-black text-eggshell font-bold uppercase tracking-widest text-sm shadow-2xl hover:bg-deep-space transition-all duration-300"
                            >
                                <span>Delegar Caso</span>
                                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                            </motion.a>
                            <motion.a
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                href="#servicios"
                                className="w-full p-6 sm:p-8 border-2 border-ink-black text-ink-black font-bold uppercase tracking-widest text-sm text-center hover:bg-ink-black hover:text-eggshell transition-all duration-300"
                            >
                                Explorar Servicios
                            </motion.a>
                        </motion.div>

                    </div>
                </motion.div>
            </div>
        </section>
    );
}
