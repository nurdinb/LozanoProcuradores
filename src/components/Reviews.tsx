import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const reviews = [
    {
        id: 1,
        quote: "Delegar nuestros procedimientos en el partido judicial de Ibiza a Lozano Procuradores es sinónimo de tranquilidad absoluta. Son proactivos, la comunicación es inmediata y su control de los plazos procesales es impecable.",
        author: "Socio Director",
        company: "Despacho de Abogados en Madrid"
    },
    {
        id: 2,
        quote: "En ejecuciones complejas necesitas a alguien resolutivo sobre el terreno. Su asistencia en lanzamientos en Eivissa nos ha ahorrado meses de paralización. Un despacho indispensable para operar en Baleares.",
        author: "Responsable de Procesal Civil",
        company: "Firma Legal en Barcelona"
    },
    {
        id: 3,
        quote: "La agilidad con la que diligencian exhortos y mandamientos ante los registros no la hemos encontrado en otros profesionales. Presentación de escritos rápida y sin fisuras a través de LexNET.",
        author: "Dirección Letrada",
        company: "Despacho en Valencia"
    },
    {
        id: 4,
        quote: "Gestionan nuestro volumen de procedimientos monitorios en Ibiza con una precisión quirúrgica. Liquidación de tasas y control de señalamientos que nos permite centrarnos en la estrategia legal.",
        author: "Letrado Interno",
        company: "Entidad Financiera"
    }
];

export default function Reviews() {
    return (
        <section className="bg-eggshell py-32 relative overflow-hidden">
            <div className="container mx-auto px-6 lg:px-12 relative z-10 max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <div className="mb-20 text-center">
                        <span className="text-dusty-denim uppercase tracking-widest text-sm font-semibold block mb-4">
                            Experiencia Letrada
                        </span>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-ink-black">
                            Lo que dicen de nosotros.
                        </h2>
                    </div>

                    {/* 4 Review Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                        {reviews.map((review, index) => (
                            <motion.div
                                key={review.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                                className="bg-white border border-blue-slate/20 p-10 lg:p-14 hover:border-blue-slate/40 hover:shadow-xl transition-all duration-500 rounded-sm group flex flex-col h-full"
                            >
                                <Quote className="w-8 h-8 text-blue-slate mb-8 group-hover:scale-110 transition-transform duration-300" />
                                <blockquote className="flex-grow">
                                    <p className="text-xl lg:text-2xl text-ink-black font-light leading-relaxed mb-10">
                                        "{review.quote}"
                                    </p>
                                </blockquote>
                                <div className="border-t border-ink-black/10 pt-8 mt-auto">
                                    <p className="text-ink-black font-bold text-lg">{review.author}</p>
                                    <p className="text-dusty-denim font-medium">{review.company}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
