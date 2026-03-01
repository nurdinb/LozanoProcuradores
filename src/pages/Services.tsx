import { motion } from 'framer-motion';

const fadeInUp = {
    initial: { y: 30, opacity: 0 },
    whileInView: { y: 0, opacity: 1 },
    transition: { duration: 0.7 },
    viewport: { once: true, margin: "-100px" }
};

const pillars = [
    {
        title: "Representación y Estrategia Procesal",
        description: "Ejercemos la representación procesal técnico-jurídica ante los tribunales del partido judicial de Ibiza. No nos limitamos a LexNET; examinamos cada expediente, impulsando su cauce procesal y colaborando con la dirección letrada para anticipar obstáculos procedimentales. Garantizamos asistencia a vistas y audiencias previas con total solvencia.",
        imageColor: "bg-zinc-200"
    },
    {
        title: "Recepción de Notificaciones y Control de Plazos",
        description: "La seguridad del letrado es nuestra prioridad. Ejecutamos la recepción diligente de notificaciones vía LexNET, filtrando e informando de inmediato. Aseguramos el cumplimiento estricto de los plazos legales, sin margen de error, y presentamos todo tipo de escritos de trámite con exactitud milimétrica. Gestionamos de manera ágil la tasación de costas y la liquidación de aranceles.",
        imageColor: "bg-zinc-800"
    },
    {
        title: "Vía de Apremio: Lanzamientos y Embargos",
        description: "Agilizamos la ejecución forzosa. Asistimos presencialmente a lanzamientos y embargos, coordinando el desalojo, cerrajero y fuerza pública si procede. Además, practicamos emplazamientos y citaciones de forma personal y directa. Monitoreamos activamente subastas electrónicas para asegurar el mejor resultado.",
        imageColor: "bg-zinc-300"
    },
    {
        title: "Diligenciamiento de Exhortos y Mandamientos",
        description: "Burocracia resuelta con contundencia. Llevamos a cabo la cumplimentación de exhortos y oficios ante Registros de la Propiedad, Mercantiles y Administraciones Públicas. Nos ocupamos del control de mandamientos de pago y la liquidación de tasas judiciales en representación del cliente de forma ágil, transparente y documentada.",
        imageColor: "bg-zinc-900"
    }
];

export default function Services() {
    return (
        <div className="bg-white min-h-screen text-graphite overflow-hidden pt-24">

            {/* Hero Section */}
            <section className="px-6 md:px-12 lg:px-24 pt-20 pb-32 border-b-8 border-graphite">
                <div className="max-w-7xl mx-auto">
                    <motion.h1
                        className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 leading-[0.9] uppercase"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        Nuestros<br />Servicios.<br />
                        <span className="text-zinc-500">Eficacia<br />Procesal.</span>
                    </motion.h1>

                    <motion.p
                        className="text-2xl md:text-3xl font-light text-zinc-600 max-w-3xl leading-snug"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        No somos un mero buzón LexNET. Somos el brazo ejecutor de tus procedimientos en el partido judicial de Ibiza.
                    </motion.p>
                </div>
            </section>

            {/* Services Pillars */}
            <section className="flex flex-col">
                {pillars.map((pillar, index) => {
                    const isEven = index % 2 === 0;

                    return (
                        <div
                            key={index}
                            className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} border-b-4 border-zinc-200`}
                        >
                            {/* Image / Graphic Side */}
                            <div className={`w-full lg:w-1/2 min-h-[50vh] relative overflow-hidden ${pillar.imageColor}`}>
                                <motion.div
                                    className="absolute inset-x-0 bottom-0 top-0 bg-graphite"
                                    initial={{ height: "100%" }}
                                    whileInView={{ height: "0%" }}
                                    transition={{ duration: 1, ease: [0.77, 0, 0.175, 1] }}
                                    viewport={{ once: true, margin: "-100px" }}
                                />
                            </div>

                            {/* Text Side */}
                            <div className={`w-full lg:w-1/2 py-24 px-6 md:px-12 lg:px-24 flex flex-col justify-center ${isEven ? 'bg-white text-graphite' : 'bg-zinc-900 text-white'}`}>
                                <div className="max-w-xl">
                                    <motion.h2
                                        className="text-4xl md:text-5xl font-bold tracking-tight mb-8"
                                        {...fadeInUp}
                                    >
                                        {pillar.title}
                                    </motion.h2>
                                    <motion.p
                                        className={`text-lg md:text-xl font-light leading-relaxed ${isEven ? 'text-zinc-600' : 'text-zinc-300'}`}
                                        {...fadeInUp}
                                    >
                                        {pillar.description}
                                    </motion.p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </section>

            {/* CTA Section */}
            <section className="py-32 px-6 md:px-12 lg:px-24 bg-gold text-graphite text-center">
                <motion.div
                    className="max-w-4xl mx-auto"
                    {...fadeInUp}
                >
                    <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">
                        ¿LISTO PARA AGILIZAR TUS PROCEDIMIENTOS?
                    </h2>
                    <a
                        href="mailto:infoprocurador@lozanoabogacia.com"
                        className="inline-block bg-graphite text-white hover:bg-zinc-800 transition-colors px-12 py-6 text-xl font-bold uppercase tracking-wider"
                    >
                        Contactar Ahora
                    </a>
                </motion.div>
            </section>
        </div>
    );
}
