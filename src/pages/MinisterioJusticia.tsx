import { motion } from 'framer-motion';
import { Gavel, FolderDown, FileSignature, Monitor } from 'lucide-react';
import SEO from '../components/SEO';

const resources = [
    {
        icon: <Gavel className="w-10 h-10 text-eggshell" />,
        title: "Calculadora de Tasas Judiciales",
        desc: "Acceso directo a la plataforma del Ministerio para la liquidación del Modelo 696.",
        link: "https://www2.agenciatributaria.gob.es/es13/h/ie06960b.html?idi=es",
        color: "bg-ink-black"
    },
    {
        icon: <FolderDown className="w-10 h-10 text-eggshell" />,
        title: "Depósitos y Consignaciones",
        desc: "Portal de Banco Santander para la gestión de cuentas de consignación judicial.",
        link: "https://www.administraciondejusticia.gob.es/paj/publico/es/servicios/depositos_y_consignaciones",
        color: "bg-deep-space"
    },
    {
        icon: <FileSignature className="w-10 h-10 text-eggshell" />,
        title: "Aranceles de Procuradores",
        desc: "Real Decreto 1373/2003, de 7 de noviembre, por el que se aprueba el arancel de derechos de los procuradores de los tribunales.",
        link: "https://www.boe.es/buscar/act.php?id=BOE-A-2003-21142",
        color: "bg-blue-slate"
    },
    {
        icon: <Monitor className="w-10 h-10 text-ink-black" />,
        title: "Acceso a LexNET Justicia",
        desc: "Plataforma oficial para la presentación de escritos y traslado de copias.",
        link: "https://lexnet.justicia.es/",
        color: "bg-dusty-denim"
    }
];

export default function MinisterioJusticia() {
    return (
        <div className="bg-eggshell min-h-screen text-ink-black overflow-hidden pt-24">
            <SEO
                title="Justicia Digital y Recursos Procesales"
                description="Accesos directos a LexNET, cálculo de tasas judiciales, consignaciones y aranceles."
                path="/ministerio-justicia"
            />

            {/* Hero Section */}
            <section className="px-6 md:px-12 lg:px-24 pt-20 pb-0 relative">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-end border-b-8 border-ink-black pb-12">
                    <motion.div
                        className="lg:w-3/4"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="text-dusty-denim font-medium tracking-widest uppercase text-sm mb-6 block border-l-2 border-dusty-denim pl-4">
                            Recursos & Justicia Digital
                        </span>

                        <h1 className="text-[3.5rem] sm:text-[4.5rem] lg:text-[6rem] xl:text-[7rem] font-bold tracking-tighter mb-4 leading-[0.85] uppercase">
                            Enlaces <br />
                            <span className="text-blue-slate italic font-serif lowercase font-light ml-[5%] block mt-2">de Utilidad</span>
                            <span className="text-ink-black block mt-2">Procesal.</span>
                        </h1>
                    </motion.div>

                    <motion.div
                        className="lg:w-1/4 pb-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        <p className="text-xl font-light text-ink-black/80 leading-snug lg:text-right">
                            Herramientas oficiales y portales de tramitación al servicio del letrado.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Asymmetrical Grid Sector */}
            <section className="px-6 md:px-12 lg:px-24 py-24 bg-ink-black relative">
                <div className="absolute top-0 right-0 w-[30vw] h-[100%] bg-deep-space -skew-x-6 translate-x-12 hidden lg:block z-0"></div>

                <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">

                    {/* Intro text block masquerading as card */}
                    <motion.div
                        className="md:col-span-2 lg:col-span-1 border border-white/10 p-12 flex flex-col justify-center items-start mb-8 lg:mb-0"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl font-bold text-white mb-6 uppercase tracking-wider">
                            La Burocracia,<br /><span className="text-dusty-denim">Simplificada.</span>
                        </h2>
                        <div className="w-12 h-1 bg-dusty-denim mb-6"></div>
                        <p className="text-lg text-eggshell/60 font-light leading-relaxed">
                            Agrupamos los accesos indispensables para la gestión del día a día procedimental. Plataformas que, sumadas a nuestra intervención directa en los tribunales, garantizan un flujo de expedientes rápido y libre de requerimientos.
                        </p>
                    </motion.div>

                    {resources.map((res, index) => (
                        <motion.a
                            key={index}
                            href={res.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className={`${res.color} p-10 flex flex-col justify-between group shadow-2xl relative overflow-hidden`}
                        >
                            <div className="absolute -right-10 -bottom-10 opacity-10 group-hover:scale-150 transition-transform duration-700">
                                {res.icon}
                            </div>

                            <div className="mb-12 relative z-10">
                                {res.icon}
                            </div>

                            <div className="relative z-10">
                                <h3 className={`text-2xl font-bold mb-3 tracking-tight ${res.color === 'bg-dusty-denim' ? 'text-ink-black' : 'text-white'}`}>
                                    {res.title}
                                </h3>
                                <p className={`text-lg font-light leading-relaxed ${res.color === 'bg-dusty-denim' ? 'text-ink-black/80' : 'text-eggshell/70'}`}>
                                    {res.desc}
                                </p>
                            </div>

                            {/* Hover accent bar */}
                            <div className={`absolute bottom-0 left-0 w-0 h-2 bg-white transition-all duration-300 group-hover:w-full`}></div>
                        </motion.a>
                    ))}
                </div>
            </section>
        </div>
    );
}
