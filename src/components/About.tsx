import { ShieldCheck, MapPin, Clock } from 'lucide-react';

export default function About() {
    return (
        <section id="despacho" className="py-24 bg-eggshell relative overflow-hidden">
            {/* Decorative */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-ink-black/10 to-transparent"></div>

            <div className="container mx-auto px-6 lg:px-12 flex flex-col lg:flex-row gap-16 items-center">
                <div className="lg:w-1/2">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-ink-black mb-6">Dirección</h2>
                    <p className="text-lg text-ink-black/80 mb-6 leading-relaxed">
                        <strong>David Lozano Portela</strong>, Procurador de los Tribunales. Graduado en Derecho con Máster en Abogacía por la UIB. Colegiado nº 351 del Ilustre Colegio de Procuradores de las Islas Baleares.
                    </p>
                    <p className="text-lg text-ink-black/80 mb-8 leading-relaxed">
                        Ofrecemos un servicio con cercanía y eficacia, actuando en todos los partidos judiciales de las Islas.
                    </p>

                    <div className="flex flex-col gap-6">
                        <div className="flex items-start gap-4">
                            <div className="p-2 bg-blue-slate/10 rounded-lg text-blue-slate mt-1">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-ink-black text-lg">Despacho Físico Permanente</h4>
                                <p className="text-ink-black/70">Avenida Ignacio Wallis, 21, Eivissa. Gestión in situ en el partido judicial de Ibiza.</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="p-2 bg-blue-slate/10 rounded-lg text-blue-slate mt-1">
                                <Clock className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-ink-black text-lg">Comunicación 24h</h4>
                                <p className="text-ink-black/70">Notificación inmediata de resoluciones y vencimientos.</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="p-2 bg-blue-slate/10 rounded-lg text-blue-slate mt-1">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-ink-black text-lg">Máxima Discreción</h4>
                                <p className="text-ink-black/70">Tratamiento confidencial de toda la documentación.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:w-1/2 relative mt-12 lg:mt-0">
                    <div className="aspect-[4/3] md:aspect-video rounded-2xl overflow-hidden shadow-2xl relative group">
                        <img
                            src="/david-lozano.jpeg"
                            alt="David Lozano Portela - Procurador"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.onerror = null;
                                target.src = '/david-lozano.jpeg';
                            }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink-black/90 via-ink-black/20 to-transparent flex items-end p-8 md:p-12">
                            <div>
                                <h3 className="text-2xl md:text-3xl font-light text-eggshell mb-4 max-w-lg">"El nexo imprescindible entre el ciudadano y la Justicia"</h3>
                                <div className="w-12 h-px bg-dusty-denim"></div>
                            </div>
                        </div>
                    </div>
                    <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-ink-black/5 flex items-center gap-4">
                        <div className="w-12 h-12 bg-eggshell rounded-full flex items-center justify-center text-blue-slate font-bold">
                            IBZ
                        </div>
                        <div>
                            <span className="block text-sm text-ink-black/60 font-medium">Sede Principal</span>
                            <span className="block font-bold text-ink-black">Eivissa, Baleares</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
