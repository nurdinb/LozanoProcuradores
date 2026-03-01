import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const reviews = [
    {
        id: 1,
        quote: "Delegar nuestros procedimientos en el partido judicial de Ibiza a Lozano Procuradores es sinónimo de tranquilidad absoluta. Son proactivos, la comunicación es inmediata y su control de los plazos procesales es impecable.",
        author: "Socio Director",
        company: "Despacho de Abogados en Madrid"
    },
    {
        id: 2,
        quote: "Teníamos un lanzamiento complicado en Eivissa y su asistencia fue clave. Resolutivos sobre el terreno y siempre un paso por delante en la gestión administrativa. Nuestro despacho de referencia en Baleares.",
        author: "Abogada Especialista en Civil",
        company: "Barcelona"
    },
    {
        id: 3,
        quote: "La agilidad con la que diligencian exhortos y mandamientos no la hemos visto en otros profesionales. Presentación de escritos rápida y sin fisuras.",
        author: "Dirección Letrada",
        company: "Despacho en Valencia"
    }
];

export default function Reviews() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextReview = () => {
        setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
    };

    const prevReview = () => {
        setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
    };

    return (
        <section className="bg-zinc-950 py-32 relative overflow-hidden flex flex-col items-center justify-center min-h-[70vh]">
            {/* Background Decorative Quote */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] pointer-events-none">
                <Quote className="w-[40rem] h-[40rem] text-white" />
            </div>

            <div className="container mx-auto px-6 lg:px-12 relative z-10 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <div className="mb-16 flex items-center gap-4 border-b border-white/10 pb-8">
                        <Quote className="w-8 h-8 text-gold" />
                        <span className="text-zinc-500 uppercase tracking-widest text-sm font-semibold">
                            Experiencia Letrada
                        </span>
                    </div>

                    <div className="relative min-h-[300px] md:min-h-[250px] flex items-center">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentIndex}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                                className="w-full"
                            >
                                <blockquote className="mb-10">
                                    <p className="text-2xl md:text-3xl lg:text-4xl text-slate-50 font-light leading-relaxed md:leading-relaxed lg:leading-relaxed">
                                        "{reviews[currentIndex].quote}"
                                    </p>
                                </blockquote>
                                <div>
                                    <p className="text-white font-medium text-lg">{reviews[currentIndex].author}</p>
                                    <p className="text-zinc-500">{reviews[currentIndex].company}</p>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Slider Controls */}
                    <div className="mt-16 flex items-center gap-6">
                        <button
                            onClick={prevReview}
                            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-white hover:bg-white/5 transition-all duration-300"
                            aria-label="Testimonio anterior"
                        >
                            <ChevronLeft className="w-5 h-5 stroke-[1.5]" />
                        </button>
                        <button
                            onClick={nextReview}
                            className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-white hover:bg-white/5 transition-all duration-300"
                            aria-label="Siguiente testimonio"
                        >
                            <ChevronRight className="w-5 h-5 stroke-[1.5]" />
                        </button>

                        <div className="ml-4 flex gap-2">
                            {reviews.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentIndex(index)}
                                    className={`h-px transition-all duration-500 ${index === currentIndex ? 'w-8 bg-gold' : 'w-4 bg-white/20 hover:bg-white/50'
                                        }`}
                                    aria-label={`Ir al testimonio ${index + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
