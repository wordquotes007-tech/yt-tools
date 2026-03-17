import { Helmet } from 'react-helmet-async';
import { SEOData, defaultSEO } from '../utils/seo';

interface SEOProps {
  data?: Partial<SEOData>;
}

export default function SEO({ data }: SEOProps) {
  const seo = { ...defaultSEO, ...data };
  const canonicalUrl = seo.canonical || window.location.href;

  return (
    <Helmet>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      {seo.keywords && <meta name="keywords" content={seo.keywords} />}

      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={seo.ogImage} />
      <meta property="og:url" content={canonicalUrl} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={seo.ogImage} />

      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'YouTube Timestamp Generator',
          description: seo.description,
          url: canonicalUrl,
          applicationCategory: 'Multimedia',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        })}
      </script>
    </Helmet>
  );
}
