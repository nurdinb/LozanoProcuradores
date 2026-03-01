import { motion, type Variants } from 'framer-motion';
import { ArrowUpRight, Scale, MonitorCheck, Landmark } from 'lucide-react';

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
        icon: <MonitorCheck className="w-12 h-12 mb-8 text-gold" strokeWidth={1.5} />,
        title: "LexNET &\nJusticia Digital",
        description: "Integración total con las plataformas del Ministerio para notificaciones inmediatas, presentación telemática y traslados de copias garantizados.",
        link: "https://lexnetjusticia.gob.es/"
    },
    {
        icon: <Scale className="w-12 h-12 mb-8 text-gold" strokeWidth={1.5} />,
        title: "Tasas\nJudiciales",
        description: "Gestión y liquidación ágil de los modelos oficiales (730, 696) y consignaciones judiciales a través del Ministerio de Justicia y entidades bancarias.",
        link: "#"
    },
    {
        icon: <Landmark className="w-12 h-12 mb-8 text-gold" strokeWidth={1.5} />,
        title: "Sedes Judiciales\nde Ibiza",
        description: "Conexión directa con los juzgados de Avenida Ignacio Wallis, Cetis y resto de sedes en las Islas Baleares, actuando de forma presencial y efectiva.",
        link: "#"
    }
];

export default function MinisterioJusticia() {
    return (
        <div className="bg-zinc-50 min-h-screen text-graphite overflow-hidden pt-24 selection:bg-gold/30 selection:text-graphite">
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
                            Conectados<br />
                            <span className="text-zinc-400">con la</span><br />
                            Justicia Digital.
                        </h1>
                        <p className="text-2xl md:text-3xl font-light text-zinc-600 max-w-4xl mt-12 leading-relaxed">
                            No es solo burocracia, es un hub de operaciones.
                            Integramos tecnología e inmediatez para acceder a todos los servicios de la Administración de Justicia en un tiempo récord.
                        </p>
                    </motion.div>

                    {/* Interactive Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {cards.map((card, idx) => (
                            <motion.a
                                href={card.link}
                                key={idx}
                                className="group block bg-white border border-zinc-200 p-12 hover:-translate-y-4 hover:border-gold hover:shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] relative"
                                variants={itemVariants}
                            >
                                {/* Arrow Icon hover indication */}
                                <ArrowUpRight className="absolute top-8 right-8 w-8 h-8 text-zinc-300 group-hover:text-gold group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" strokeWidth={1} />

                                {card.icon}

                                <h3 className="text-3xl lg:text-4xl font-bold tracking-tight mb-8 whitespace-pre-line leading-tight">
                                    {card.title}
                                </h3>

                                <p className="text-lg text-zinc-600 font-light leading-relaxed mb-8">
                                    {card.description}
                                </p>

                                {/* Simulated Loading/Accent Bar */}
                                <div className="h-1 w-12 bg-zinc-200 group-hover:w-full group-hover:bg-gold transition-all duration-500 ease-out" />
                            </motion.a>
                        ))}
                    </div>

                </motion.div>
            </section>
        </div>
    );
}
