import { Helmet } from 'react-helmet-async';

export default function SEO({ 
  title, 
  description, 
  canonical, 
  ogImage = "/api/media/assets/room.png",
  ogType = "website" 
}) {
  const siteTitle = "Clubhouse Apothecary | Premium Rugby & Performance Grooming";
  const fullTitle = title ? `${title} | Clubhouse Apothecary` : siteTitle;
  const defaultDescription = "Premium self-care and grooming essentials for the modern rugby player. Crafted in the UK for the post-match recovery.";
  const metaDescription = description || defaultDescription;
  
  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={canonical || "https://clubhouse-apothecary.pages.dev"} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={canonical || "https://clubhouse-apothecary.pages.dev"} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={ogImage} />

      {/* Additional Performance & Discovery Tags */}
      <meta name="robots" content="index, follow" />
      <meta name="theme-color" content="#1B2D1B" />
    </Helmet>
  );
}
