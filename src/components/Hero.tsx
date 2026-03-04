import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-eggshell">
            <div className="absolute inset-0 bg-gradient-to-br from-eggshell to-eggshell/50 z-0"></div>

            {/* Decorative background element */}
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-slate/5 rounded-full blur-3xl -z-10 transform translate-x-1/2"></div>
            <div className="absolute bottom-1/4 left-0 w-[30rem] h-[30rem] bg-dusty-denim/5 rounded-full blur-3xl -z-10 transform -translate-x-1/2"></div>

            <div className="container mx-auto px-6 lg:px-12 relative z-10">
                <div className="max-w-3xl">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={{
                            hidden: { opacity: 0 },
                            visible: {
                                opacity: 1,
                                transition: { staggerChildren: 0.1 }
                            }
                        }}
                    >
                        <motion.span
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
                            }}
                            className="inline-block px-3 py-1 bg-ink-black/5 border border-ink-black/10 rounded-full text-ink-black font-semibold text-xs tracking-widest uppercase mb-6"
                        >
                            Procurador Colegiado ICPIB nº 351
                        </motion.span>
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-ink-black leading-tight mb-6">
                            {["Lozano", "Procuradores.", "Tu", "experto"].map((word, i) => (
                                <motion.span
                                    key={i}
                                    className="inline-block mr-3 md:mr-4"
                                    variants={{
                                        hidden: { opacity: 0, y: 30 },
                                        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
                                    }}
                                >
                                    {word}
                                </motion.span>
                            ))}
                            <br className="hidden md:block" />
                            <motion.span
                                className="text-dusty-denim inline-block"
                                variants={{
                                    hidden: { opacity: 0, y: 30 },
                                    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
                                }}
                            >
                                Procurador en Ibiza y Formentera.
                            </motion.span>
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.8 }}
                    >
                        <p className="text-lg md:text-xl text-ink-black/80 mb-10 leading-relaxed max-w-2xl font-light">
                            Representación procesal con agilidad táctica y rigor balear. Especialistas en <strong className="font-medium text-ink-black">todo tipo de procedimientos</strong> y en la gestión masiva de <strong className="font-medium text-ink-black">Bancos y Seguros</strong>.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-16">
                            <motion.a whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} href="mailto:infoprocurador@lozanoabogacia.com" className="px-8 py-4 bg-ink-black text-eggshell text-center font-bold uppercase tracking-wider rounded-md hover:bg-blue-slate transition-colors">
                                Delegar Caso Ahora
                            </motion.a>
                            <motion.a whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} href="#servicios" className="px-8 py-4 border border-ink-black/20 text-ink-black text-center font-medium rounded-md hover:border-blue-slate hover:text-blue-slate transition-colors">
                                Explorar Servicios
                            </motion.a>
                        </div>
                    </motion.div>

                    {/* Trust indicators */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1.2 }}
                        className="flex items-center gap-6 border-t border-ink-black/10 pt-8"
                    >
                        <div className="flex -space-x-3">
                            <div className="w-12 h-12 rounded-full border-2 border-eggshell bg-deep-space flex flex-col items-center justify-center text-white">
                                <span className="text-[10px] font-bold">100%</span>
                                <span className="text-[8px] uppercase tracking-tighter">Éxito</span>
                            </div>
                            <div className="w-12 h-12 rounded-full border-2 border-eggshell bg-blue-slate flex flex-col items-center justify-center text-white">
                                <span className="text-[10px] font-bold">+5k</span>
                                <span className="text-[8px] uppercase tracking-tighter">Exped.</span>
                            </div>
                        </div>
                        <div>
                            <div className="flex text-dusty-denim mb-1">
                                {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-4 h-4 fill-current" />)}
                            </div>
                            <span className="text-sm font-medium text-ink-black/80">
                                Abogados confían en nuestra precisión procesal
                            </span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
