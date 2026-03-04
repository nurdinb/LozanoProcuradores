import SEO from '../components/SEO';

export default function Legal() {
    return (
        <div className="bg-eggshell min-h-screen text-ink-black overflow-hidden pt-24 selection:bg-blue-slate/30 selection:text-ink-black">
            <SEO
                title="Información Legal"
                description="Aviso legal, política de privacidad y política de cookies de Lozano Procuradores, procurador en Ibiza y Baleares."
                path="/legal"
            />
            <section className="px-6 md:px-12 lg:px-24 py-32 max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-12 uppercase">
                    Información Legal
                </h1>

                <div className="space-y-12 font-light text-deep-space/80 leading-relaxed text-lg">
                    <div>
                        <h2 className="text-2xl font-bold text-ink-black mb-4">Aviso Legal</h2>
                        <p className="mb-4">
                            En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y Comercio Electrónico, a continuación, se exponen los datos identificativos del titular de la web.
                        </p>
                        <p>
                            [David Lozano Portela].
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-ink-black mb-4">Política de Privacidad</h2>
                        <p className="mb-4">
                            A efectos de lo previsto en el Reglamento (UE) 2016/679 del Parlamento Europeo y del Consejo de 27 de abril de 2016 (RGPD) y la Ley Orgánica 3/2018, de 5 de diciembre, de Protección de Datos Personales y garantía de los derechos digitales, le informamos que los datos personales aportados serán tratados bajo la responsabilidad del titular con la finalidad de gestionar las solicitudes de información y/o consultas realizadas.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-ink-black mb-4">Política de Cookies</h2>
                        <p className="mb-4">
                            Este sitio web puede utilizar cookies técnicas indispensables para el correcto funcionamiento y visualización del sitio web por parte del usuario. No se utilizan cookies para recoger información de carácter personal sin el consentimiento previo.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
