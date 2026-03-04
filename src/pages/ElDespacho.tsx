import { motion, type Variants } from 'framer-motion';
import { Scale, GraduationCap, MapPin, ArrowRight } from 'lucide-react';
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

export default function ElDespacho() {
    return (
        <div className="bg-eggshell min-h-screen text-ink-black overflow-hidden pt-24">
            <SEO
                title="El Despacho — David Lozano Portela"
                description="Conoce al procurador David Lozano Portela. Despacho de procuración procesal en Ibiza con enfoque en eficacia, cercanía y máxima diligencia."
                path="/el-despacho"
            />

            {/* Hero Section - YLaw style massive typography */}
            <section className="px-6 md:px-12 lg:px-24 pt-20 pb-24 lg:pb-32 relative">
                <div className="absolute top-0 right-0 w-[50vw] h-[80vh] bg-blue-slate/5 -skew-x-12 translate-x-40 hidden lg:block -z-10"></div>

                <motion.div
                    className="max-w-7xl mx-auto"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <motion.div variants={itemVariants} className="mb-8">
                        <span className="text-dusty-denim font-medium tracking-widest uppercase text-sm border-l-2 border-dusty-denim pl-4">
                            Director de la firma
                        </span>
                    </motion.div>

                    <motion.h1
                        className="text-[4rem] sm:text-[5.5rem] md:text-[7rem] lg:text-[8rem] font-bold tracking-tighter mb-8 leading-[0.85] uppercase"
                        variants={itemVariants}
                    >
                        Procesal <br />
                        <span className="text-blue-slate md:ml-[10%] lg:ml-[15%] block mt-2">con Nombre</span>
                        <span className="text-dusty-denim text-3xl sm:text-4xl md:text-5xl lg:text-6xl block mt-6 md:mt-8 tracking-tight font-light lowercase font-serif italic">y apellidos.</span>
                    </motion.h1>

                    <motion.div
                        className="lg:w-1/2 lg:ml-auto mt-16 lg:-mt-20 relative z-20"
                        variants={itemVariants}
                    >
                        <p className="text-xl md:text-2xl font-light text-ink-black/80 leading-snug border-l-4 border-ink-black pl-6 py-2">
                            La postulación procesal no debe ser un trámite ciego, sino una barrera táctica.
                            <strong> David Lozano Portela</strong> ejerce de nexo imprescindible entre la ciudadanía,
                            la dirección letrada y los Tribunales de Justicia en Ibiza.
                        </p>
                    </motion.div>
                </motion.div>
            </section>

            {/* Asymmetrical Photo & Bio Section */}
            <section className="px-6 md:px-12 lg:px-24 pb-32">
                <div className="max-w-7xl mx-auto flex flex-col xl:flex-row gap-16 xl:gap-24 relative">

                    {/* Left: Giant Panoramic Photo */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="xl:w-7/12 relative"
                    >
                        <div className="aspect-[4/3] md:aspect-video rounded-none overflow-hidden shadow-2xl relative group">
                            <img
                                src="/david-lozano.jpeg"
                                alt="David Lozano Portela"
                                className="w-full h-full object-cover grayscale-[20%] contrast-110 transition-transform duration-1000 group-hover:scale-105"
                                onError={(e) => {
                                    const target = e.target as HTMLImageElement;
                                    target.onerror = null;
                                    target.src = '/david-lozano.jpeg';
                                }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-tr from-ink-black/60 to-transparent flex items-end p-8 md:p-12 mix-blend-multiply"></div>

                            {/* Floating Stats over Image */}
                            <div className="absolute bottom-0 left-0 bg-ink-black text-white p-6 md:p-8 flex items-center gap-8 shadow-2xl translate-y-6 translate-x-6">
                                <div>
                                    <span className="block text-3xl font-bold">Nº 351</span>
                                    <span className="text-dusty-denim text-xs uppercase tracking-widest">Colegiado ICPIB</span>
                                </div>
                                <div className="w-px h-12 bg-white/20"></div>
                                <div>
                                    <span className="block text-3xl font-bold text-blue-slate">Ibiza</span>
                                    <span className="text-dusty-denim text-xs uppercase tracking-widest">Sede Central</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Sharp Typography & Biography Blocks */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                        className="xl:w-5/12 pt-12 xl:pt-0 flex flex-col justify-center"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-ink-black mb-8 uppercase">
                            Cualificación <br /><span className="text-blue-slate">Técnica.</span>
                        </h2>

                        <div className="space-y-12">
                            <div className="relative pl-8">
                                <div className="absolute left-0 top-1 w-2 h-2 bg-dusty-denim rounded-full"></div>
                                <div className="absolute left-[3px] top-3 bottom-[-3rem] w-px bg-dusty-denim/30"></div>
                                <h3 className="text-xl font-bold mb-3 flex items-center gap-3">
                                    <GraduationCap className="w-5 h-5 text-blue-slate" /> Formación Superior
                                </h3>
                                <p className="text-ink-black/70 leading-relaxed font-light text-lg">
                                    Graduado en Derecho con Máster Oficial en Abogacía por la Universitat de les Illes Balears (UIB). Base académica sólida enfocada en el rigor procedimental.
                                </p>
                            </div>

                            <div className="relative pl-8">
                                <div className="absolute left-0 top-1 w-2 h-2 bg-dusty-denim rounded-full"></div>
                                <div className="absolute left-[3px] top-3 bottom-[-3rem] w-px bg-dusty-denim/30"></div>
                                <h3 className="text-xl font-bold mb-3 flex items-center gap-3">
                                    <Scale className="w-5 h-5 text-blue-slate" /> Ilustre Colegio
                                </h3>
                                <p className="text-ink-black/70 leading-relaxed font-light text-lg">
                                    Incorporado al Ilustre Colegio de Procuradores de las Islas Baleares bajo el número de colegiado 351. Garantía de independencia y de sujeción absoluta a las normas deontológicas.
                                </p>
                            </div>

                            <div className="relative pl-8">
                                <div className="absolute left-0 top-1 w-2 h-2 bg-dusty-denim rounded-full"></div>
                                <h3 className="text-xl font-bold mb-3 flex items-center gap-3">
                                    <MapPin className="w-5 h-5 text-blue-slate" /> Presencia Táctica
                                </h3>
                                <p className="text-ink-black/70 leading-relaxed font-light text-lg">
                                    Despacho físico y permanente en la Avenida Ignacio Wallis 21, muy próximo a la sede de los juzgados en Eivissa. Agilidad logística sobre el terreno.
                                </p>
                            </div>
                        </div>

                        <div className="mt-16">
                            <a href="mailto:infoprocurador@lozanoabogacia.com" className="inline-flex items-center gap-4 text-ink-black hover:text-blue-slate transition-colors font-bold uppercase tracking-widest text-sm group border-b border-ink-black pb-2 hover:border-blue-slate">
                                Contactar Directamente
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
