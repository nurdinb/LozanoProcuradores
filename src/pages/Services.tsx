import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';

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
        number: "01",
        color: "bg-ink-black text-eggshell"
    },
    {
        title: "Recepción de Notificaciones y Control de Plazos",
        description: "La seguridad del letrado es nuestra prioridad. Ejecutamos la recepción diligente de notificaciones vía LexNET, filtrando e informando de inmediato. Aseguramos el cumplimiento estricto de los plazos legales, sin margen de error, y presentamos todo tipo de escritos de trámite con exactitud milimétrica.",
        number: "02",
        color: "bg-deep-space text-eggshell"
    },
    {
        title: "Vía de Apremio: Lanzamientos y Embargos",
        description: "Agilizamos la ejecución forzosa. Asistimos presencialmente a lanzamientos y embargos, coordinando el desalojo, cerrajero y fuerza pública si procede. Además, practicamos emplazamientos y citaciones de forma personal y directa. Monitoreamos activamente subastas electrónicas para asegurar el mejor resultado.",
        number: "03",
        color: "bg-blue-slate text-white"
    },
    {
        title: "Diligenciamiento de Exhortos y Mandamientos",
        description: "Burocracia resuelta con contundencia. Llevamos a cabo la cumplimentación de exhortos y oficios ante Registros de la Propiedad, Mercantiles y Administraciones Públicas. Nos ocupamos del control de mandamientos de pago y la liquidación de tasas judiciales en representación del cliente de forma ágil, transparente y documentada.",
        number: "04",
        color: "bg-dusty-denim text-ink-black"
    }
];

export default function Services() {
    return (
        <div className="bg-eggshell min-h-screen text-ink-black overflow-hidden pt-24 relative">
            <div className="absolute top-0 right-0 w-[60vw] h-[80vh] bg-ink-black -skew-x-12 translate-x-1/3 hidden lg:block -z-10"></div>
            <SEO
                title="Servicios Procesales"
                description="Representación procesal, notificaciones LexNET, lanzamientos, embargos y diligenciamiento de exhortos en Ibiza y Baleares."
                path="/servicios"
            />

            {/* Hero Section */}
            <section className="px-6 md:px-12 lg:px-24 pt-20 pb-24 lg:pb-32 relative">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-24 items-end">

                    <div className="lg:w-7/12">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        >
                            <span className="text-dusty-denim font-bold tracking-widest uppercase text-xs mb-8 block lg:text-eggshell mix-blend-difference">
                                Catálogo Operativo
                            </span>
                            <h1 className="text-[4rem] sm:text-[5.5rem] md:text-[7rem] lg:text-[8rem] font-bold tracking-tighter mb-8 leading-[0.85] uppercase lg:text-eggshell mix-blend-difference">
                                Alta<br />
                                <span className="text-dusty-denim italic font-serif lowercase font-light ml-[10%] block mt-2">precisión</span>
                                Jurídica.
                            </h1>
                        </motion.div>
                    </div>

                    <div className="lg:w-5/12 bg-white p-8 md:p-12 shadow-2xl relative z-10 lg:-mb-32">
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <h3 className="text-2xl font-bold mb-6 text-ink-black">
                                <span className="text-dusty-denim">No</span> somos correos. <br />Somos el escudo del Letrado.
                            </h3>
                            <p className="text-xl font-light text-ink-black/80 leading-relaxed mb-8">
                                Delegar en Lozano Procuradores significa blindar la retaguardia procesal. Asumimos la carga procedimental extrema con rigor germánico y contacto directo.
                            </p>
                            <ul className="space-y-4 font-medium text-ink-black/70">
                                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-blue-slate" /> Cero retrasos.</li>
                                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-blue-slate" /> Previsión táctica.</li>
                                <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-blue-slate" /> Ejecución impecable.</li>
                            </ul>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Huge Staggered List Section */}
            <section className="px-6 md:px-12 lg:px-24 py-32 bg-ink-black text-eggshell relative z-0">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col gap-24 lg:gap-32">
                        {pillars.map((pillar, index) => (
                            <motion.div
                                key={index}
                                {...fadeInUp}
                                transition={{ duration: 0.7, delay: index * 0.1 }}
                                className={`flex flex-col lg:flex-row gap-8 lg:gap-16 items-start w-full ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
                            >
                                {/* Massive Number Block */}
                                <div className={`lg:w-4/12 flex items-center justify-center p-12 ${pillar.color} shadow-2xl skew-y-3`}>
                                    <span className="text-[8rem] md:text-[12rem] font-bold tracking-tighter leading-none opacity-90 transition-transform duration-500 hover:scale-110">
                                        {pillar.number}
                                    </span>
                                </div>

                                {/* Content Block */}
                                <div className="lg:w-8/12 flex flex-col justify-center pt-8">
                                    <h2 className="text-3xl md:text-5xl font-bold tracking-tighter mb-6 text-white">
                                        {pillar.title}.
                                    </h2>
                                    <p className="text-xl md:text-2xl leading-relaxed text-eggshell/70 font-light border-l-4 border-dusty-denim pl-6">
                                        {pillar.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="px-6 md:px-12 lg:px-24 py-32 bg-deep-space text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-blue-slate/10 mix-blend-overlay"></div>
                <div className="max-w-4xl mx-auto relative z-10">
                    <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tighter text-white mb-10 leading-[0.9] uppercase">
                        ¿Listo para delegar la carga <span className="text-dusty-denim italic lowercase font-serif font-light">procesal?</span>
                    </h2>
                    <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href="mailto:infoprocurador@lozanoabogacia.com"
                        className="inline-flex items-center gap-4 bg-eggshell text-ink-black px-10 py-5 font-bold uppercase tracking-widest hover:bg-white transition-colors shadow-2xl"
                    >
                        Solicitar Colaboración
                        <ArrowRight className="w-5 h-5" />
                    </motion.a>
                </div>
            </section>
        </div>
    );
}
