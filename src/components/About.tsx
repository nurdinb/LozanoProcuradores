import { ShieldCheck, MapPin, Clock } from 'lucide-react';

export default function About() {
    return (
        <section id="despacho" className="py-24 bg-stone relative overflow-hidden">
            {/* Decorative */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-graphite/10 to-transparent"></div>

            <div className="container mx-auto px-6 lg:px-12 flex flex-col lg:flex-row gap-16 items-center">
                <div className="lg:w-1/2">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-graphite mb-6">Dirección Letrada</h2>
                    <p className="text-lg text-graphite/80 mb-6 leading-relaxed">
                        <strong>David Lozano Portela</strong>, Procurador de los Tribunales. Graduado en Derecho con Máster en Abogacía por la UIB. Colegiado nº 351 del Ilustre Colegio de Procuradores de las Islas Baleares.
                    </p>
                    <p className="text-lg text-graphite/80 mb-8 leading-relaxed">
                        Ofrecemos un servicio con cercanía y eficacia, actuando en todos los partidos judiciales de las Islas.
                    </p>

                    <div className="flex flex-col gap-6">
                        <div className="flex items-start gap-4">
                            <div className="p-2 bg-gold/10 rounded-lg text-gold mt-1">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-graphite text-lg">Despacho Físico Permanente</h4>
                                <p className="text-graphite/70">Avenida Ignacio Wallis, 21, Eivissa. Gestión in situ en el partido judicial de Ibiza.</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="p-2 bg-gold/10 rounded-lg text-gold mt-1">
                                <Clock className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-graphite text-lg">Comunicación 24h</h4>
                                <p className="text-graphite/70">Notificación inmediata de resoluciones y vencimientos.</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="p-2 bg-gold/10 rounded-lg text-gold mt-1">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-graphite text-lg">Máxima Discreción</h4>
                                <p className="text-graphite/70">Tratamiento confidencial de toda la documentación.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:w-1/2 relative">
                    <div className="aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl relative">
                        <div className="absolute inset-0 bg-gradient-to-tr from-graphite via-graphite/90 to-graphite/80 flex items-center justify-center p-12 text-center">
                            <div className="border border-gold/30 p-12 rounded-xl backdrop-blur-sm">
                                <h3 className="text-3xl font-light text-stone mb-4">"El nexo imprescindible entre el ciudadano y la Justicia"</h3>
                                <div className="w-12 h-px bg-gold mx-auto"></div>
                            </div>
                        </div>
                    </div>
                    <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gold/20 rounded-full blur-2xl -z-10"></div>
                    <div className="absolute -top-6 -right-6 w-32 h-32 bg-graphite/10 rounded-full blur-2xl -z-10"></div>
                </div>
            </div>
        </section>
    );
}
