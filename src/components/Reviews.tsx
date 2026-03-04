import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
    {
        id: 1,
        quote: "Garantiza el control absoluto. Proactividad inmediata y un dominio impecable de los tiempos procesales que nos ahorra sorpresas.",
        author: "Socio Director",
        company: "Despacho de Abogados, Madrid",
        time: "Hace 2 meses",
        initials: "SD"
    },
    {
        id: 2,
        quote: "Eficiencia milimétrica.",
        author: "Letratado Interno",
        company: "Entidad Financiera, Baleares",
        time: "Hace 1 semana",
        initials: "LI"
    },
    {
        id: 3,
        quote: "Su asistencia presencial en lanzamientos complejos ha evitado meses de paralización en nuestros expedientes hipotecarios.",
        author: "Dpto. Procesal Civil",
        company: "Firma Legal, Barcelona",
        time: "Hace 3 meses",
        initials: "PC"
    },
    {
        id: 4,
        quote: "Llevamos colaborando 3 años ininterrumpidos.La comunicación es fluida, directa y 100% técnica.",
        author: "Dirección Letrada",
        company: "Bufete Corporativo, Valencia",
        time: "Hace 5 meses",
        initials: "DL"
    },
    {
        id: 5,
        quote: "Confiar la tasación de costas y liquidación de aranceles a su equipo nos ha liberado de una carga administrativa enorme.",
        author: "Abogada Asociada",
        company: "Despacho Multidisciplinar, Ibiza",
        time: "Colaboradores desde 2023",
        initials: "AA"
    },
    {
        id: 6,
        quote: "Conocen perfectamente el criterio de los juzgados locales. Un seguro de vida.",
        author: "Letrado Senior",
        company: "Firma de Litigación, Bilbao",
        time: "Hace 4 meses",
        initials: "LS"
    },
    {
        id: 7,
        quote: "Extraen lo urgente al momento, revisan los embargos y señalan los defectos antes de que terminen los plazos.",
        author: "Coordinador Jurídico",
        company: "Fondo de Recuperación, Madrid",
        time: "Hace 1 mes",
        initials: "CJ"
    },
    {
        id: 8,
        quote: "Impecable gestión de mandamientos de pago. Absoluta transparencia y provisión de fondos detallada al céntimo. Muy recomendables.",
        author: "Director Financiero",
        company: "Despacho Penalista, Sevilla",
        time: "Hace 6 meses",
        initials: "DF"
    },
    {
        id: 9,
        quote: "Asumen carteras masivas sin degradar la atención, sus reportes nos permite tener el estado real de 120 procedimientos actualizados cada viernes.",
        author: "Responsable de Recuperaciones",
        company: "Aseguradora Nacional",
        time: "Colaboradores desde 2021",
        initials: "RR"
    }
];

export default function Reviews() {
    return (
        <section className="bg-eggshell py-24 md:py-32 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[40vw] h-[100%] bg-blue-slate/5 -skew-x-12 translate-x-24 hidden lg:block z-0"></div>

            <div className="container mx-auto px-6 lg:px-12 relative z-10 max-w-7xl">

                {/* Header Asimétrico YLaw */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="mb-20 lg:mb-32 lg:w-8/12"
                >
                    <span className="text-dusty-denim uppercase tracking-widest text-sm font-semibold mb-6 flex items-center gap-4">
                        <div className="w-12 h-px bg-dusty-denim"></div>
                        Trayectoria Testada
                    </span>
                    <h2 className="text-[3.5rem] sm:text-[4.5rem] lg:text-[6rem] font-bold tracking-tighter text-ink-black leading-[0.85] uppercase">
                        Reputación <br />
                        <span className="text-blue-slate italic font-serif lowercase font-light ml-[10%] block mt-2">Operativa.</span>
                    </h2>
                    <p className="mt-8 text-xl text-ink-black/80 font-light max-w-2xl leading-relaxed">
                        Fidelidad institucional pura. Directorios, firmas y entidades confían en nuestra eficacia resolutiva sobre el terreno balear.
                    </p>
                </motion.div>

                {/* Grid de Reseñas "Estilo Maps" */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {reviews.map((review, index) => (
                        <motion.div
                            key={review.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                            className="bg-white p-8 border border-ink-black/5 rounded-2xl shadow-sm hover:shadow-xl hover:border-blue-slate/20 transition-all duration-300 flex flex-col h-full"
                        >
                            {/* Header de la tarjeta (Avatar + Info) */}
                            <div className="flex justify-between items-start mb-6">
                                <div className="flex gap-4 items-center">
                                    <div className="w-12 h-12 rounded-full bg-deep-space text-eggshell flex items-center justify-center font-bold text-lg flex-shrink-0">
                                        {review.initials}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-ink-black text-sm leading-tight">{review.author}</h4>
                                        <span className="text-dusty-denim text-xs font-medium">{review.company}</span>
                                    </div>
                                </div>
                                <span className="text-ink-black/40 text-xs font-medium whitespace-nowrap bg-eggshell px-2 py-1 rounded-md">
                                    {review.time}
                                </span>
                            </div>

                            {/* Estrellas */}
                            <div className="flex gap-1 mb-4 text-[#F5B041]">
                                {[1, 2, 3, 4, 5].map((s) => (
                                    <Star key={s} className="w-4 h-4 fill-current" />
                                ))}
                            </div>

                            {/* Contenido/Quote */}
                            <p className="text-ink-black/80 font-light leading-relaxed flex-grow text-[0.95rem]">
                                {review.quote}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
