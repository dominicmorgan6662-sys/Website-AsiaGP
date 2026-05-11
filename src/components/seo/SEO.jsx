import { Helmet } from 'react-helmet-async';

export default function SEO({
  title,
  description,
  canonical,
  ogImage,
  jsonLd,
  noIndex = false,
}) {
  const siteName = 'Neware — Precision Battery Testing Equipment';
  const fullTitle = title ? `${title} | ${siteName}` : siteName;
  const defaultDesc = 'World-class battery testing equipment since 1998. BTS4000, BTS9000, IGBT, BTS8000 series. 500+ models, 150+ countries. Trusted by MIT, Stanford, Tesla, LG, Samsung SDI.';
  const desc = description || defaultDesc;
  const image = ogImage || '/og-image.png';
  const url = canonical || 'https://newarebattery.com';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      {noIndex && <meta name="robots" content="noindex,nofollow" />}

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content="Neware" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={image} />

      {/* Canonical */}
      <link rel="canonical" href={url} />

      {/* JSON-LD */}
      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      )}
    </Helmet>
  );
}
