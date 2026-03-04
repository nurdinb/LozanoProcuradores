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
                    <div className="aspect-[4/3] md:aspect-video rounded-2xl overflow-hidden shadow-2xl relative group mb-8">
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
                    </div>

                    {/* Google Maps Embed - High Contrast Style */}
                    <div className="rounded-2xl overflow-hidden shadow-xl border border-ink-black/10 relative h-[300px] sm:h-[400px]">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1551.789182061247!2d1.4293806!3d38.9113605!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1299415413063f97%3A0xe104fc81a17dc580!2sAv.%20d%27Ignasi%20Wallis%2C%2021%2C%20Planta%202%2C%20Despacho%20204%2C%2007800%20Eivissa%2C%20Illes%2C%20Baleares!5e0!3m2!1ses!2ses!4v1709581234567!5m2!1ses!2ses"
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: 'grayscale(60%) contrast(1.1)' }}
                            allowFullScreen={false}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Mapa de Ubicación Lozano Procuradores"
                        ></iframe>
                    </div>

                    {/* Floating Badge (Moved to bottom of map) */}
                    <div className="absolute bottom-[-1.5rem] left-6 bg-white p-6 rounded-2xl shadow-xl border border-ink-black/5 flex items-center gap-4 z-10">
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
