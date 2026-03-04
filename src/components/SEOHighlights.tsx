import { motion } from 'framer-motion';
import { Gavel, Key } from 'lucide-react';

export default function SEOHighlights() {
    return (
        <section className="py-24 bg-eggshell border-t border-ink-black/10">
            <div className="container mx-auto px-6 lg:px-12 flex flex-col gap-24">

                {/* Highlight 1: Sustituciones Urgentes */}
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="lg:w-1/2"
                    >
                        <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-slate/10 text-blue-slate shadow-sm border border-blue-slate/20">
                            <Gavel className="w-8 h-8" />
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-ink-black mb-6">
                            Sustituciones en Vistas y Audiencias Previas en Ibiza
                        </h2>
                        <p className="text-lg text-ink-black/80 leading-relaxed md:text-xl">
                            Asumimos señalamientos y sustituciones procesales con estudio previo del caso. Cobertura total en el partido judicial de Ibiza para Audiencias Previas, Juicios Orales y comparecencias, garantizando una defensa inquebrantable de la estrategia letrada.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="lg:w-1/2 w-full rounded-2xl overflow-hidden aspect-video bg-gradient-to-tr from-deep-space to-deep-space/90 shadow-2xl relative flex items-center justify-center p-8"
                    >
                        <div className="absolute inset-0 bg-blue-slate/5 mix-blend-overlay"></div>
                        <div className="relative z-10 text-center border border-white/10 p-8 rounded-xl backdrop-blur-sm bg-white/5">
                            <span className="text-dusty-denim font-medium tracking-widest uppercase text-sm mb-4 block">Asistencia Inmediata</span>
                            <span className="text-3xl text-eggshell font-light">Amplia experiencia judicial</span>
                        </div>
                    </motion.div>
                </div>

                {/* Highlight 2: Ejecuciones y Lanzamientos */}
                <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-20">
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="lg:w-1/2"
                    >
                        <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-slate/10 text-blue-slate shadow-sm border border-blue-slate/20">
                            <Key className="w-8 h-8" />
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-ink-black mb-6">
                            Gestión de Lanzamientos y Embargos en Baleares
                        </h2>
                        <p className="text-lg text-ink-black/80 leading-relaxed md:text-xl">
                            Ejecución material implacable. Asistencia presencial expedita para asegurar lanzamientos y embargos. Tramitamos el diligenciamiento de exhortos y mandamientos con autoridades locales, manteniendo informado al Letrado en tiempo real.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="lg:w-1/2 w-full rounded-2xl overflow-hidden aspect-video bg-gradient-to-bl from-blue-slate to-blue-slate/90 shadow-2xl relative flex items-center justify-center p-8"
                    >
                        <div className="absolute inset-0 bg-ink-black/10 mix-blend-overlay"></div>
                        <div className="relative z-10 text-center border border-white/10 p-8 rounded-xl backdrop-blur-sm bg-white/5">
                            <span className="text-eggshell font-medium tracking-widest uppercase text-sm mb-4 block">Eficacia Ejecutiva</span>
                            <span className="text-3xl text-white font-light">Recuperación efectiva</span>
                        </div>
                    </motion.div>
                </div>

            </div>
        </section>
    );
}
