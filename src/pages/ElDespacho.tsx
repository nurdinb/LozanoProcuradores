import { motion, type Variants } from 'framer-motion';
import { Scale, GraduationCap, MapPin } from 'lucide-react';

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

export default function ElDespacho() {
    return (
        <div className="bg-white min-h-screen text-graphite overflow-hidden pt-24">
            {/* Hero Section */}
            <section className="px-6 md:px-12 lg:px-24 pt-20 pb-32">
                <motion.div
                    className="max-w-7xl mx-auto"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <motion.h1
                        className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tighter mb-8 leading-[0.85] uppercase"
                        variants={itemVariants}
                    >
                        Humanos<br />antes que<br />
                        <span className="text-zinc-400">Procuradores.</span>
                    </motion.h1>

                    <motion.p
                        className="text-2xl md:text-3xl font-light text-zinc-600 max-w-3xl leading-snug mt-12"
                        variants={itemVariants}
                    >
                        Eficacia procesal en Ibiza con nombre y apellidos.
                    </motion.p>
                </motion.div>
            </section>

            {/* Asymmetrical Layout: Photo + Bio & Credentials */}
            <section className="px-6 md:px-12 lg:px-24 py-24 border-t-8 border-graphite bg-zinc-50">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">

                    {/* Left Column: Photo Placeholder */}
                    <motion.div
                        className="w-full lg:w-5/12 relative aspect-[3/4] overflow-hidden"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        viewport={{ once: true, margin: "-100px" }}
                    >
                        <div className="absolute inset-0 bg-zinc-800 flex items-center justify-center">
                            {/* Future image goes here */}
                            <span className="text-zinc-600 uppercase tracking-widest text-sm font-medium">
                                [Fotografía de David Lozano]
                            </span>
                        </div>

                        {/* Animating reveal mask */}
                        <motion.div
                            className="absolute inset-0 bg-white"
                            initial={{ height: "100%" }}
                            whileInView={{ height: "0%" }}
                            transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1], delay: 0.2 }}
                            viewport={{ once: true, margin: "-100px" }}
                        />
                    </motion.div>

                    {/* Right Column: Bio & Credentials */}
                    <motion.div
                        className="w-full lg:w-7/12 flex flex-col justify-center"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-100px" }}
                    >
                        <motion.h2
                            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-10 leading-none"
                            variants={itemVariants}
                        >
                            DAVID LOZANO<br />
                            <span className="text-zinc-400 font-light">PORTELA</span>
                        </motion.h2>

                        <motion.div variants={itemVariants} className="flex flex-col gap-6 mb-16 max-w-2xl">
                            <p className="text-xl md:text-2xl font-light text-zinc-600 leading-relaxed">
                                David Lozano Portela dirige este despacho ofreciendo cercanía y una eficacia implacable ante los tribunales. Su profundo compromiso asegura que cada caso proceda ininterrumpidamente, sin la frialdad de los trámites legales obsoletos.
                            </p>
                            <p className="text-lg md:text-xl font-light text-zinc-600 leading-relaxed">
                                La complejidad de los juzgados en las Islas Baleares exige una representación procesal presencial y diligente. Lideramos un equipo altamente cualificado en el área procesal. Nuestro conocimiento de la Ley de Enjuiciamiento Civil y nuestra total integración con LexNET nos permite anticiparnos a los plazos, evitar preclusiones y garantizar que la dirección letrada reciba las notificaciones de forma inmediata y clasificada.
                            </p>
                            <p className="text-lg md:text-xl font-light text-zinc-600 leading-relaxed">
                                Actuamos en todos los partidos judiciales de Ibiza y Formentera, siendo el nexo de confianza para despachos de la península y del extranjero.
                            </p>
                        </motion.div>

                        {/* Credentials Minimal Grid */}
                        <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12" variants={itemVariants}>

                            <div className="flex flex-col gap-4 border-l-2 border-gold pl-6">
                                <GraduationCap className="w-8 h-8 text-graphite/40" strokeWidth={1.5} />
                                <h3 className="text-2xl md:text-3xl font-bold tracking-tight">Graduado en<br />Derecho</h3>
                            </div>

                            <div className="flex flex-col gap-4 border-l-2 border-gold pl-6">
                                <Scale className="w-8 h-8 text-graphite/40" strokeWidth={1.5} />
                                <h3 className="text-2xl md:text-3xl font-bold tracking-tight">Máster en Abogacía<br /><span className="text-zinc-400 font-light">por la UIB</span></h3>
                            </div>

                            <div className="flex flex-col gap-4 border-l-2 border-gold pl-6 md:col-span-2">
                                <MapPin className="w-8 h-8 text-graphite/40" strokeWidth={1.5} />
                                <h3 className="text-2xl md:text-3xl font-bold tracking-tight max-w-lg">
                                    Actuación en <span className="text-gold">todos los partidos judiciales</span> de las Islas Baleares.
                                </h3>
                            </div>

                        </motion.div>
                    </motion.div>

                </div>
            </section>
        </div>
    );
}
