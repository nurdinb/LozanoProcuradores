import { Shield, Clock, FileText, Home } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
    {
        icon: <Shield className="w-8 h-8 text-gold" />,
        title: "Representación Jurídica",
        description: "Garantizamos que el proceso cumpla la normativa procesal ante los tribunales."
    },
    {
        icon: <Clock className="w-8 h-8 text-gold" />,
        title: "Control de Plazos",
        description: "Revisión y presentación dentro de los plazos legales, realizando comunicaciones y traslados."
    },
    {
        icon: <FileText className="w-8 h-8 text-gold" />,
        title: "Exhortos y Mandamientos",
        description: "Cumplimentación ante Registros y Administraciones, liquidando tasas si es necesario."
    },
    {
        icon: <Home className="w-8 h-8 text-gold" />,
        title: "Lanzamientos y Embargos",
        description: "Asistencia gestionando el desalojo, cambio de cerradura y entrega de llaves."
    }
];

export default function ServicesGrid() {
    return (
        <section id="servicios" className="py-24 bg-white">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-graphite mb-4">Nuestros Servicios</h2>
                    <div className="w-24 h-1 bg-gold mx-auto mb-6"></div>
                    <p className="text-graphite/80 max-w-2xl mx-auto text-lg leading-relaxed">
                        Ofrecemos un servicio integral, transparente y eficaz para garantizar
                        la máxima agilidad en sus procedimientos.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                            className="bg-stone p-8 rounded-xl border border-graphite/5 hover:border-gold/30 hover:-translate-y-1 hover:shadow-lg hover:shadow-gold/5 transition-all duration-300 group"
                        >
                            <div className="mb-6 p-4 bg-white rounded-full inline-block group-hover:scale-110 transition-transform duration-300 shadow-sm">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-graphite mb-3">{service.title}</h3>
                            <p className="text-graphite/80 leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
