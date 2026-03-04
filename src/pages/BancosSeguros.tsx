import { motion, type Variants } from 'framer-motion';
import { Building2, Clock, BarChart3, ShieldCheck, FileText, Landmark, ArrowRight } from 'lucide-react';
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

const advantages = [
    {
        icon: <Clock className="w-10 h-10 text-blue-slate" strokeWidth={1.5} />,
        title: "Control Masivo de Plazos",
        description: "Procesamos cientos de expedientes simultáneos con un sistema de alertas que garantiza cero preclusiones. Cada plazo queda monitorizado desde la notificación hasta el vencimiento."
    },
    {
        icon: <BarChart3 className="w-10 h-10 text-blue-slate" strokeWidth={1.5} />,
        title: "Tasa de Éxito en Notificaciones",
        description: "Nuestra tasa de localización y notificación efectiva supera la media del sector. Agotamos todas las vías antes de recurrir a la publicación edictal, optimizando tiempos y costes."
    },
    {
        icon: <ShieldCheck className="w-10 h-10 text-blue-slate" strokeWidth={1.5} />,
        title: "Reporte en Tiempo Real",
        description: "Dashboard de seguimiento con actualización continua del estado de cada procedimiento. Su departamento jurídico tiene visibilidad total sin necesidad de llamadas ni correos de seguimiento."
    }
];

const services = [
    {
        icon: <Landmark className="w-8 h-8 text-blue-slate" strokeWidth={1.5} />,
        title: "Ejecuciones Hipotecarias",
        description: "Asistencia a subastas electrónicas, lanzamientos coordinados y gestión integral de la vía de apremio con presencia física en todas las diligencias."
    },
    {
        icon: <FileText className="w-8 h-8 text-blue-slate" strokeWidth={1.5} />,
        title: "Procedimientos Monitorios",
        description: "Tramitación ágil de reclamaciones de cantidad: desde la presentación de la petición inicial hasta la ejecución del decreto o la oposición del deudor."
    },
    {
        icon: <Building2 className="w-8 h-8 text-blue-slate" strokeWidth={1.5} />,
        title: "Recuperación de Deuda",
        description: "Gestión de carteras de impagados con seguimiento individualizado por expediente. Embargos, averiguaciones patrimoniales y localización de activos en Baleares."
    }
];

export default function BancosSeguros() {
    return (
        <div className="bg-eggshell min-h-screen text-ink-black overflow-hidden pt-24">
            <SEO
                title="Bancos y Seguros — Gestión Procesal Masiva"
                description="Procuración para entidades financieras y aseguradoras en Ibiza y Baleares: ejecuciones hipotecarias, monitorios, recuperación de deuda y gestión masiva de carteras judiciales."
                path="/bancos-y-seguros"
            />

            {/* Hero Section — Deep Space dark corporative block */}
            <section className="bg-deep-space text-eggshell px-6 md:px-12 lg:px-24 pt-20 pb-32 relative overflow-hidden">
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-blue-slate/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-slate/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4 pointer-events-none" />

                <motion.div
                    className="max-w-7xl mx-auto relative z-10"
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                >
                    <motion.div variants={itemVariants} className="flex items-center gap-3 mb-10">
                        <Building2 className="w-6 h-6 text-dusty-denim" strokeWidth={1.5} />
                        <span className="text-dusty-denim uppercase tracking-widest text-sm font-semibold">
                            Especialidad Institucional
                        </span>
                    </motion.div>

                    <motion.h1
                        className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-10 leading-[0.9] uppercase"
                        variants={itemVariants}
                    >
                        Agilidad Procesal<br />para Entidades<br />
                        <span className="text-dusty-denim">Financieras y<br />Aseguradoras.</span>
                    </motion.h1>

                    <motion.p
                        className="text-xl md:text-2xl font-light text-dusty-denim max-w-3xl leading-relaxed mt-12"
                        variants={itemVariants}
                    >
                        Gestión masiva de carteras judiciales en Ibiza y Baleares. Un solo interlocutor para cientos de expedientes: ejecuciones hipotecarias, monitorios, reclamaciones de cantidad y recuperación de deuda con control de plazos absoluto.
                    </motion.p>

                    <motion.div variants={itemVariants} className="mt-12">
                        <a
                            href="mailto:infoprocurador@lozanoabogacia.com"
                            className="inline-flex items-center gap-3 px-10 py-5 bg-blue-slate text-eggshell font-bold text-lg uppercase tracking-wider hover:bg-blue-slate/90 transition-all duration-300 shadow-lg shadow-blue-slate/20 group"
                        >
                            Solicitar Reunión
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </a>
                    </motion.div>
                </motion.div>
            </section>

            {/* Advantages Grid — 3 Columns */}
            <section className="px-6 md:px-12 lg:px-24 py-32 bg-eggshell">
                <motion.div
                    className="max-w-7xl mx-auto"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <motion.div variants={itemVariants} className="mb-20">
                        <span className="text-dusty-denim uppercase tracking-widest text-sm font-semibold block mb-4">
                            Ventajas Operativas
                        </span>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-tight text-ink-black">
                            ¿Por qué confían<br />en nosotros?
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
                        {advantages.map((adv, idx) => (
                            <motion.div
                                key={idx}
                                className="bg-white border border-blue-slate/15 p-10 lg:p-12 hover:border-blue-slate/40 hover:shadow-xl transition-all duration-500 group"
                                variants={itemVariants}
                            >
                                <div className="mb-8 group-hover:scale-110 transition-transform duration-300">
                                    {adv.icon}
                                </div>
                                <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-6 text-ink-black">
                                    {adv.title}
                                </h3>
                                <p className="text-lg text-deep-space/80 font-light leading-relaxed">
                                    {adv.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </section>

            {/* Specific Services */}
            <section className="px-6 md:px-12 lg:px-24 py-32 border-t-2 border-ink-black/5">
                <motion.div
                    className="max-w-7xl mx-auto"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <motion.div variants={itemVariants} className="mb-20">
                        <span className="text-dusty-denim uppercase tracking-widest text-sm font-semibold block mb-4">
                            Servicios Especializados
                        </span>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-tight text-ink-black">
                            Áreas de<br />actuación.
                        </h2>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
                        {services.map((service, idx) => (
                            <motion.div
                                key={idx}
                                className="py-12 lg:px-12 border-b lg:border-b-0 lg:border-r last:border-r-0 last:border-b-0 border-blue-slate/15"
                                variants={itemVariants}
                            >
                                <div className="mb-6">{service.icon}</div>
                                <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-6 text-ink-black">
                                    {service.title}
                                </h3>
                                <p className="text-lg text-deep-space/80 font-light leading-relaxed">
                                    {service.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </section>

            {/* CTA Section */}
            <section className="py-32 px-6 md:px-12 lg:px-24 bg-deep-space text-eggshell text-center">
                <motion.div
                    className="max-w-4xl mx-auto"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7 }}
                >
                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-8 uppercase">
                        ¿Gestionamos su cartera en Baleares?
                    </h2>
                    <p className="text-xl md:text-2xl font-light text-dusty-denim mb-12 max-w-2xl mx-auto leading-relaxed">
                        Solicite una reunión para conocer cómo nuestra procuración especializada puede optimizar la operativa de su departamento jurídico.
                    </p>
                    <a
                        href="mailto:infoprocurador@lozanoabogacia.com"
                        className="inline-block bg-eggshell text-ink-black hover:bg-eggshell/90 transition-colors px-12 py-6 text-xl font-bold uppercase tracking-wider"
                    >
                        Contactar Ahora
                    </a>
                </motion.div>
            </section>
        </div>
    );
}
