import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-stone">
            <div className="absolute inset-0 bg-gradient-to-br from-stone to-stone/50 z-0"></div>

            {/* Decorative background element */}
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl -z-10 transform translate-x-1/2"></div>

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
                            className="inline-block px-3 py-1 bg-graphite/5 border border-graphite/10 rounded-full text-graphite font-semibold text-xs tracking-widest uppercase mb-6"
                        >
                            Procurador Colegiado ICPIB nº 351
                        </motion.span>
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-graphite leading-tight mb-6">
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
                                className="text-gold inline-block"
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
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    >
                        <p className="text-lg md:text-xl text-graphite/80 mb-10 leading-relaxed max-w-2xl">
                            Eficacia implacable para direcciones letradas exigentes. Garantizamos la máxima celeridad en la tramitación y un control de plazos absoluto, sin margen de error. Delegar no debe ser un riesgo, sino una certeza probada.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-10">
                            <motion.a whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} href="#contacto" className="px-8 py-4 bg-gold text-white text-center font-medium rounded-md hover:bg-gold/90 transition-all duration-300 shadow-lg shadow-gold/20">
                                Contactar al despacho
                            </motion.a>
                            <motion.a whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} href="#servicios" className="px-8 py-4 border border-graphite/20 text-graphite text-center font-medium rounded-md hover:border-gold hover:text-gold transition-colors">
                                Ver Servicios
                            </motion.a>
                        </div>

                        {/* Trust Bar */}
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-6 border-t border-graphite/10">
                            <div className="flex gap-1">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <Star key={star} className="w-5 h-5 fill-current text-yellow-500" />
                                ))}
                            </div>
                            <span className="text-sm font-medium text-graphite/80">
                                Excelente 5.0/5 basado en valoraciones de despachos colaboradores.
                            </span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
