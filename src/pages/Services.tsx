import { motion } from 'framer-motion';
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
        imageColor: "bg-eggshell border border-ink-black/10"
    },
    {
        title: "Recepción de Notificaciones y Control de Plazos",
        description: "La seguridad del letrado es nuestra prioridad. Ejecutamos la recepción diligente de notificaciones vía LexNET, filtrando e informando de inmediato. Aseguramos el cumplimiento estricto de los plazos legales, sin margen de error, y presentamos todo tipo de escritos de trámite con exactitud milimétrica. Gestionamos de manera ágil la tasación de costas y la liquidación de aranceles.",
        imageColor: "bg-deep-space"
    },
    {
        title: "Vía de Apremio: Lanzamientos y Embargos",
        description: "Agilizamos la ejecución forzosa. Asistimos presencialmente a lanzamientos y embargos, coordinando el desalojo, cerrajero y fuerza pública si procede. Además, practicamos emplazamientos y citaciones de forma personal y directa. Monitoreamos activamente subastas electrónicas para asegurar el mejor resultado.",
        imageColor: "bg-blue-slate"
    },
    {
        title: "Diligenciamiento de Exhortos y Mandamientos",
        description: "Burocracia resuelta con contundencia. Llevamos a cabo la cumplimentación de exhortos y oficios ante Registros de la Propiedad, Mercantiles y Administraciones Públicas. Nos ocupamos del control de mandamientos de pago y la liquidación de tasas judiciales en representación del cliente de forma ágil, transparente y documentada.",
        imageColor: "bg-ink-black"
    }
];

export default function Services() {
    return (
        <div className="bg-eggshell min-h-screen text-ink-black overflow-hidden pt-24">
            <SEO
                title="Servicios Procesales"
                description="Representación procesal, notificaciones LexNET, lanzamientos, embargos y diligenciamiento de exhortos en Ibiza y Baleares."
                path="/servicios"
            />

            {/* Hero Section */}
            <section className="px-6 md:px-12 lg:px-24 pt-20 pb-32 border-b-8 border-ink-black bg-white">
                <div className="max-w-7xl mx-auto">
                    <motion.h1
                        className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 leading-[0.9] uppercase"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        Nuestros<br />Servicios.<br />
                        <span className="text-dusty-denim">Eficacia<br />Procesal.</span>
                    </motion.h1>

                    <motion.p
                        className="text-2xl md:text-3xl font-light text-deep-space/80 max-w-3xl leading-snug"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        Procuración integral en Ibiza. Resolvemos la burocracia para que el Letrado construya su caso.
                    </motion.p>
                </div>
            </section>

            {/* Detailed Services Pillars */}
            <section className="py-24 md:py-32">
                <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
                    <div className="space-y-32">
                        {pillars.map((pillar, index) => (
                            <div key={index} className={`flex flex-col lg:flex-row gap-12 lg:gap-24 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>

                                {/* Abstract Visual Representation */}
                                <motion.div
                                    className="w-full lg:w-1/2"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                >
                                    <div className={`aspect-square sm:aspect-video lg:aspect-square rounded-sm shadow-2xl relative overflow-hidden ${pillar.imageColor}`}>
                                        <div className="absolute inset-0 bg-texture opacity-20 mix-blend-overlay"></div>
                                        <div className="absolute top-8 left-8 text-white/30 font-bold text-8xl md:text-9xl leading-none">0{index + 1}</div>
                                        <div className="absolute bottom-8 right-8 w-1/3 aspect-square border-4 border-white/20 rounded-full"></div>
                                        {index % 2 === 0 && <div className="absolute top-1/2 left-1/4 w-full h-px bg-white/30 transform -rotate-45"></div>}
                                    </div>
                                </motion.div>

                                {/* Content */}
                                <motion.div
                                    className="w-full lg:w-1/2"
                                    variants={fadeInUp}
                                    initial="initial"
                                    whileInView="whileInView"
                                >
                                    <span className="text-dusty-denim uppercase tracking-widest text-sm font-semibold mb-4 block">Pilar Operativo 0{index + 1}</span>
                                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8 text-ink-black leading-tight">
                                        {pillar.title}
                                    </h2>
                                    <p className="text-xl md:text-2xl font-light text-deep-space/80 leading-relaxed mb-8">
                                        {/* Intro sentence (everything until the first period) */}
                                        {pillar.description.split('.')[0]}.
                                    </p>
                                    <p className="text-lg text-deep-space/70 font-light leading-relaxed">
                                        {/* The rest of the paragraph */}
                                        {pillar.description.substring(pillar.description.indexOf('.') + 1).trim()}
                                    </p>
                                </motion.div>

                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
