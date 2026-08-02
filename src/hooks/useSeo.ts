import { useEffect } from 'react';

export interface SeoProps {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
  canonical?: string;
  jsonLd?: string;
}

export function SeoHead({
  title,
  description,
  keywords = 'best restaurants in Ulcinj, Porto Milena restaurant, fine dining Montenegro, pasta Ulcinj, seafood restaurant Velika Plaza, pizza Ulcinj, private dining Ulcinj',
  ogImage = '/gallery/portomilena.restaurant_1722436397_3424367158169501963_3740342874.jpg',
  ogType = 'website',
  canonical,
  jsonLd,
}: SeoProps) {
  useEffect(() => {
    document.title = title;
    setMeta('description', description);
    setMeta('keywords', keywords);
    setMeta('og:title', title);
    setMeta('og:description', description);
    setMeta('og:image', ogImage);
    setMeta('og:type', ogType);
    setMeta('og:locale', 'en_GB');
    setMeta('twitter:title', title);
    setMeta('twitter:description', description);
    setMeta('twitter:image', ogImage);
    if (canonical) {
      let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = canonical;
    }
    if (jsonLd) {
      let script = document.querySelector('#json-ld-seo') as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement('script');
        script.id = 'json-ld-seo';
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = jsonLd;
    }
  }, [title, description, keywords, ogImage, ogType, canonical, jsonLd]);
  return null;
}

function setMeta(name: string, content: string) {
  let el = document.querySelector(`meta[name="${name}"], meta[property="${name}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    if (name.startsWith('og:') || name.startsWith('twitter:')) {
      el.setAttribute('property', name);
    } else {
      el.setAttribute('name', name);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export const siteUrl = 'https://portomilena.me';

export const defaultSeo: SeoProps = {
  title: 'Plaza Porto Milena | Premium Fine Dining & Pasta | Ulcinj, Montenegro',
  description: 'Experience the pinnacle of Mediterranean fine dining at Plaza Porto Milena in Ulcinj. Hand-crafted pasta, fresh Adriatic seafood, wood-fired pizzas, and a breathtaking terrace near Velika Plaza. Book your table today.',
  keywords: 'best restaurants in Ulcinj, Porto Milena restaurant, fine dining Montenegro, seafood restaurant Velika Plaza, steakhouse Ulcinj, private dining Ulcinj, restaurants near Long Beach Ulcinj, Mediterranean restaurant Montenegro, romantic dinner Ulcinj, outdoor dining terrace Ulcinj, best rump steak Montenegro, hand-crafted pasta Ulcinj, wood-fired pizza Ulcinj, wine pairing Montenegro, vegan options restaurant Ulcinj, gluten-free dining Montenegro, sunset dinner Adriatic, corporate dinner venue Ulcinj, birthday restaurant Montenegro, Adriatic seafood fresh catch, Porto Milena channel dining, Ulcinj Old Town restaurant, best steak dinner Montenegro, fine dining near me Montenegro, restaurant with parking Ulcinj',
  canonical: siteUrl,
};

export function restaurantSchema() {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: 'Plaza Porto Milena',
    image: [
      '/gallery/portomilena.restaurant_1722436397_3424367158169501963_3740342874.jpg',
      '/gallery/portomilena.restaurant_1717236720_3380749100981359687_3740342874.jpg',
      '/gallery/portomilena.restaurant_1710526676_3324461171430908507_3740342874.jpg',
    ],
    '@id': 'https://portomilena.me/#restaurant',
    url: 'https://portomilena.me/',
    telephone: '+38269241144',
    priceRange: '€€€',
    servesCuisine: ['Mediterranean', 'Italian', 'Seafood', 'European', 'Montenegrin', 'Steakhouse'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Velika Plaza R-17',
      addressLocality: 'Ulcinj',
      postalCode: '85360',
      addressCountry: 'ME',
    },
    geo: { '@type': 'GeoCoordinates', latitude: '41.9056', longitude: '19.2592' },
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '08:00',
      closes: '01:00',
    }],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.6',
      reviewCount: '9',
      bestRating: '5',
    },
    hasMenu: 'https://portomilena.me/menu',
    menu: 'https://portomilena.me/menu',
    acceptsReservations: 'Yes',
    amenityFeature: [
      'Private dining room', 'Vegan options', 'Free Wi-Fi',
      'Outdoor patio', 'Free Parking', 'Live music',
    ],
  });
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  });
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  });
}
