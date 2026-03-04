import { motion, type Variants } from 'framer-motion';
import { ArrowUpRight, Scale, MonitorCheck, Landmark } from 'lucide-react';
import SEO from '../components/SEO';

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15
        }
    }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const cards = [
    {
        icon: <MonitorCheck className="w-12 h-12 mb-8 text-blue-slate" strokeWidth={1.5} />,
        title: "LexNET &\nJusticia Digital",
        description: "Integración total con las plataformas del Ministerio para notificaciones inmediatas, presentación telemática y traslados de copias garantizados.",
        link: "https://lexnetjusticia.gob.es/"
    },
    {
        icon: <Scale className="w-12 h-12 mb-8 text-blue-slate" strokeWidth={1.5} />,
        title: "Tasas\nJudiciales",
        description: "Gestión y liquidación ágil de los modelos oficiales (730, 696) y consignaciones judiciales a través del Ministerio de Justicia y entidades bancarias.",
        link: "#"
    },
    {
        icon: <Landmark className="w-12 h-12 mb-8 text-blue-slate" strokeWidth={1.5} />,
        title: "Sedes Judiciales\nde Ibiza",
        description: "Conexión directa con los juzgados de Avenida Ignacio Wallis, Cetis y resto de sedes en las Islas Baleares, actuando de forma presencial y efectiva.",
        link: "#"
    }
];

export default function MinisterioJusticia() {
    return (
        <div className="bg-eggshell min-h-screen text-ink-black overflow-hidden pt-24">
            <SEO
                title="Justicia Digital y Recursos Procesales"
                description="LexNET, tasas judiciales y conexión directa con sedes judiciales de Ibiza y Baleares. Integración total con la Administración de Justicia."
                path="/ministerio-justicia"
            />
            <section className="px-6 md:px-12 lg:px-24 py-32">
                <motion.div
                    className="max-w-7xl mx-auto"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                >

                    {/* Header */}
                    <motion.div className="mb-24 md:mb-32" variants={itemVariants}>
                        <h1 className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tighter mb-8 leading-[0.85] uppercase">
                            Recursos<br />
                            <span className="text-dusty-denim">Procesales.</span>
                        </h1>
                        <p className="text-2xl md:text-3xl font-light text-deep-space/80 max-w-3xl leading-snug">
                            Pasarela directa con la Administración de Justicia española. Legalidad telemática inquebrantable.
                        </p>
                    </motion.div>

                    {/* Resources Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {cards.map((card, idx) => (
                            <motion.a
                                href={card.link}
                                target={card.link !== "#" ? "_blank" : "_self"}
                                rel="noopener noreferrer"
                                key={idx}
                                className="group bg-white border border-ink-black/10 p-10 hover:bg-ink-black hover:text-white transition-colors duration-500 relative overflow-hidden"
                                variants={itemVariants}
                            >
                                <ArrowUpRight className="absolute top-8 right-8 w-6 h-6 text-ink-black/30 group-hover:text-eggshell/50 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                                {card.icon}
                                <h3 className="text-3xl md:text-4xl font-bold tracking-tight mb-6 whitespace-pre-line leading-none">
                                    {card.title}
                                </h3>
                                <p className="text-deep-space/70 group-hover:text-eggshell/70 font-light text-lg leading-relaxed transition-colors duration-500">
                                    {card.description}
                                </p>
                            </motion.a>
                        ))}
                    </div>

                </motion.div>
            </section>
        </div>
    );
}
