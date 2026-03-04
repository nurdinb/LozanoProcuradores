import { Helmet } from 'react-helmet-async';

interface SEOProps {
    title: string;
    description: string;
    path?: string;
}

const BASE_URL = 'https://www.lozanoprocuradores.com';
const SITE_NAME = 'Lozano Procuradores';

export default function SEO({ title, description, path = '' }: SEOProps) {
    const fullTitle = `${title} | ${SITE_NAME}`;
    const url = `${BASE_URL}${path}`;

    return (
        <Helmet>
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            <meta property="og:type" content="website" />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={url} />
            <meta property="og:site_name" content={SITE_NAME} />
            <link rel="canonical" href={url} />
        </Helmet>
    );
}
