import { motion } from 'framer-motion';
import { Gavel, Key } from 'lucide-react';

export default function SEOHighlights() {
    return (
        <section className="py-24 md:py-32 bg-eggshell border-t border-ink-black/10 overflow-hidden relative">
            <div className="absolute top-1/2 left-0 w-full h-[800px] bg-blue-slate/5 -skew-y-6 transform origin-top-left -z-10"></div>

            <div className="container mx-auto px-6 lg:px-12 flex flex-col gap-32">

                {/* Highlight 1: Sustituciones Urgentes - Asymmetrical left */}
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24 relative">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="lg:w-5/12 z-20"
                    >
                        <div className="mb-8 inline-flex items-center justify-center p-4 bg-ink-black text-eggshell shadow-2xl">
                            <Gavel className="w-8 h-8" />
                        </div>
                        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-ink-black mb-8 leading-[0.9] uppercase">
                            Presencia <br />
                            <span className="text-dusty-denim font-light lowercase font-serif italic ml-8 md:ml-12 block mt-2">inquebrantable.</span>
                        </h2>
                        <p className="text-xl text-ink-black/80 leading-relaxed font-light mb-8 relative pl-6 border-l-2 border-dusty-denim">
                            Asumimos señalamientos y sustituciones procesales con estudio previo del caso. Cobertura total en el partido judicial de Ibiza para Audiencias Previas, Juicios Orales y comparecencias.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                        className="lg:w-7/12 w-full aspect-[4/3] md:aspect-video bg-deep-space relative overflow-hidden flex items-end p-8 md:p-12 shadow-2xl lg:-ml-12 z-10 group"
                    >
                        <div className="absolute inset-0 bg-blue-slate/20 mix-blend-overlay group-hover:scale-110 transition-transform duration-700"></div>
                        <div className="relative z-10 max-w-sm">
                            <span className="text-dusty-denim font-bold tracking-widest uppercase text-xs mb-4 block">Ibiza Norte & Sur</span>
                            <span className="text-3xl md:text-4xl text-eggshell font-light leading-snug">Garantizamos la defensa de la estrategia letrada en Sala.</span>
                        </div>
                    </motion.div>
                </div>

                {/* Highlight 2: Ejecuciones y Lanzamientos - Asymmetrical right */}
                <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-24 relative mt-16 md:mt-24">
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="lg:w-5/12 z-20"
                    >
                        <div className="mb-8 inline-flex items-center justify-center p-4 bg-ink-black text-eggshell shadow-2xl">
                            <Key className="w-8 h-8" />
                        </div>
                        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter text-ink-black mb-8 leading-[0.9] uppercase">
                            Ejecución <br />
                            <span className="text-dusty-denim font-light lowercase font-serif italic ml-8 md:ml-12 block mt-2">implacable.</span>
                        </h2>
                        <p className="text-xl text-ink-black/80 leading-relaxed font-light mb-8 relative pl-6 border-l-2 border-dusty-denim">
                            Asistencia presencial expedita para asegurar lanzamientos y embargos. Tramitamos el diligenciamiento de exhortos y mandamientos con autoridades locales.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                        className="lg:w-7/12 w-full aspect-[4/3] md:aspect-video bg-ink-black relative overflow-hidden flex items-end p-8 md:p-12 shadow-2xl lg:-mr-12 z-10 group"
                    >
                        <div className="absolute inset-0 bg-dusty-denim/10 mix-blend-overlay group-hover:scale-110 transition-transform duration-700"></div>
                        <div className="relative z-10 max-w-sm">
                            <span className="text-blue-slate font-bold tracking-widest uppercase text-xs mb-4 block">Baleares</span>
                            <span className="text-3xl md:text-4xl text-white font-light leading-snug">Recuperación efectiva. Información en tiempo real para el Letrado.</span>
                        </div>
                    </motion.div>
                </div>

            </div>
        </section>
    );
}
