import { motion, type Variants } from 'framer-motion';
import { Scale, GraduationCap, MapPin } from 'lucide-react';
import SEO from '../components/SEO';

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
        <div className="bg-eggshell min-h-screen text-ink-black overflow-hidden pt-24">
            <SEO
                title="El Despacho — David Lozano Portela"
                description="Conoce al procurador David Lozano Portela. Despacho de procuración procesal en Ibiza con enfoque en eficacia, cercanía y máxima diligencia."
                path="/el-despacho"
            />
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
                        <span className="text-dusty-denim">Procuradores.</span>
                    </motion.h1>

                    <motion.p
                        className="text-2xl md:text-3xl font-light text-deep-space/80 max-w-3xl leading-snug mt-12"
                        variants={itemVariants}
                    >
                        Eficacia procesal en Ibiza con nombre y apellidos.
                    </motion.p>
                </motion.div>
            </section>

            {/* Asymmetrical Layout: Photo + Bio & Credentials */}
            <section className="px-6 md:px-12 lg:px-24 py-24 border-t-8 border-ink-black bg-white">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">

                    {/* Left Column: Photo Placeholder */}
                    <motion.div
                        className="w-full lg:w-5/12 relative aspect-[3/4] overflow-hidden"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <div className="absolute inset-0 bg-ink-black flex flex-col items-center justify-center p-8 text-center border-4 border-eggshell">
                            <span className="text-blue-slate text-xl font-light uppercase tracking-widest mb-4">David Lozano Portela</span>
                            <div className="w-12 h-px bg-dusty-denim mb-4"></div>
                            <span className="text-eggshell/60 text-sm tracking-wider">Procurador de los Tribunales</span>
                        </div>
                    </motion.div>

                    {/* Right Column: Content */}
                    <motion.div
                        className="w-full lg:w-7/12 flex flex-col justify-center"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: "-100px" }}
                    >
                        <motion.h2 className="text-4xl lg:text-5xl font-bold tracking-tighter mb-8 text-ink-black" variants={itemVariants}>
                            Sobre la Dirección
                        </motion.h2>

                        {/* Extended Bio */}
                        <motion.div className="space-y-6 text-lg lg:text-xl font-light text-deep-space/80 leading-relaxed mb-12" variants={itemVariants}>
                            <p>
                                Soy <strong>David Lozano Portela</strong>, Graduado en Derecho por la Universidad de las Islas Baleares (UIB) y con Máster Universitario en Abogacía por la misma institución. Como profesional colegiado perteneciente al <strong>Ilustre Colegio de Procuradores de las Islas Baleares (nº 351)</strong>, rijo mi labor bajo los más estrictos códigos deontológicos.
                            </p>
                            <p>
                                Mi trayectoria jurídica me ha permitido comprender que la procuración moderna no puede limitarse al "traslado" sistemático de escritos. Nuestro despacho en Eivissa (Avenida Ignacio Wallis) no es un simple buzón procesal; es un nodo de gestión donde estudiamos, anticipamos y facilitamos la labor de la dirección letrada.
                            </p>
                            <p>
                                Cada expediente se asume con pleno conocimiento técnico y procesal. Creemos firmemente que la eficacia resolutiva ante las sedes judiciales requiere inmediatez, una lectura legal profunda y un compromiso absoluto con los intereses de nuestros clientes y despachos colaboradores.
                            </p>
                        </motion.div>

                        {/* Credentials List */}
                        <div className="space-y-8">
                            <motion.div className="flex items-start gap-6 border-b border-ink-black/10 pb-6" variants={itemVariants}>
                                <div className="mt-1">
                                    <GraduationCap className="w-8 h-8 text-blue-slate" strokeWidth={1.5} />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-ink-black mb-2">Formación Jurídica Integral</h3>
                                    <p className="text-deep-space/70 font-light leading-relaxed">
                                        Graduado en Derecho y Máster en Abogacía (UIB). Capacidad técnica superior para el estudio de expedientes y acompañamiento estratégico.
                                    </p>
                                </div>
                            </motion.div>

                            <motion.div className="flex items-start gap-6 border-b border-ink-black/10 pb-6" variants={itemVariants}>
                                <div className="mt-1">
                                    <Scale className="w-8 h-8 text-blue-slate" strokeWidth={1.5} />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-ink-black mb-2">Colegiación Oficial</h3>
                                    <p className="text-deep-space/70 font-light leading-relaxed">
                                        Ilustre Colegio de Procuradores de las Islas Baleares (Colegiado nº 351). Máximas garantías deontológicas.
                                    </p>
                                </div>
                            </motion.div>

                            <motion.div className="flex items-start gap-6 pb-6" variants={itemVariants}>
                                <div className="mt-1">
                                    <MapPin className="w-8 h-8 text-blue-slate" strokeWidth={1.5} />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-ink-black mb-2">Presencia en el Partido Judicial</h3>
                                    <p className="text-deep-space/70 font-light leading-relaxed">
                                        Ubicación in situ en Ibiza (Av. Ignacio Wallis) para gestión directa, ágil e interpersonal en sede judicial.
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
