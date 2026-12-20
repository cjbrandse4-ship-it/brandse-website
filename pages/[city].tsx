import { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, CheckCircle, TreePine, Shield, Scissors, Sprout, AlertTriangle, Phone, ArrowRight, ChevronDown, Wrench, HelpCircle, Leaf, DollarSign } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEOHead from '../components/SEOHead';
import Breadcrumbs from '../components/Breadcrumbs';
import LastUpdated from '../components/LastUpdated';
import RichText, { stripLinks } from '../components/RichText';
import { useLanguage } from '../lib/useLanguage';
import { siteConfig, ORG_ID } from '../lib/seo';
import { cityPageDate } from '../data/pageDates';
import { bylawLinks } from '../data/bylawLinks';
import { locations, getLocation, getLocationSlug, citySeo, Location } from '../data/locations';
import { useState } from 'react';

interface Props {
  location: Location;
}

const serviceLinks = [
  { key: 'treeRemoval', href: '/tree-removal', icon: TreePine },
  { key: 'stumpGrinding', href: '/stump-grinding', icon: CheckCircle },
  { key: 'treeTrimming', href: '/tree-trimming', icon: Scissors },
  { key: 'hedgeTrimming', href: '/hedge-trimming', icon: Sprout },
  { key: 'treePlanting', href: '/tree-planting', icon: Shield },
  { key: 'emergency', href: '/emergency-services', icon: AlertTriangle },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="font-semibold text-gray-900 pr-4">{q}</span>
        <ChevronDown className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {/* Answer stays in the DOM (schema/visible-content parity for
          crawlers) — only its visibility toggles. */}
      <div className={`px-6 pb-4 ${open ? '' : 'hidden'}`}>
        <p className="text-gray-600 leading-relaxed"><RichText text={a} /></p>
      </div>
    </div>
  );
}

const projectQuoteLabels: Record<string, { en: string; fr: string }> = {
  hudson: { en: 'Request a quote for a tree near a garage', fr: 'Demander une soumission pour un arbre près du garage' },
  beaconsfield: { en: 'Get a quote for tight access near a pool', fr: 'Demander une soumission pour un accès restreint près de la piscine' },
};

export default function CityPage({ location }: Props) {
  const { lang, t, getLocalizedPath } = useLanguage();
  const lt = t.locationTemplate;
  const city = location.name;
  const modifiedDate = cityPageDate(location.slug);
  const quoteUrl = `${getLocalizedPath('/contact')}?town=${location.slug}`;
  const cityContent = location.content[lang];

  const r = (s: string) => s.replace(/\{city\}/g, city);

  // Prefer the per-city SEO override (unique title/description); fall back to
  // the generic template for any slug without one.
  const seoOverride = citySeo[location.slug]?.[lang];
  const title = seoOverride?.title ?? r(lt.title);
  const metaDesc = seoOverride?.description ?? r(lt.metaDesc);
  const path = lang === 'fr' ? `/fr/${location.slug}` : `/${location.slug}`;

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: cityContent.faqs.map(faq => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: stripLinks(faq.a),
      },
    })),
  };

  // A Service node referencing the single org entity (ORG_ID) — NOT another
  // TreeService with a synthetic local address. One business, 23 service
  // areas; the org's real address/hours live once in _document.tsx.
  // No aggregateRating — self-serving review markup is disallowed by Google.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        serviceType: 'Tree Services',
        name: lang === 'fr' ? `Services d'arbres à ${city}` : `Tree Services in ${city}`,
        description: metaDesc,
        url: `${siteConfig.domain}${path}`,
        provider: { '@id': ORG_ID },
        areaServed: { '@type': 'City', name: city },
        // Real job photos from this city (data/locations.ts).
        ...(location.photos?.length ? {
          image: location.photos.map((p) => ({
            '@type': 'ImageObject',
            contentUrl: `${siteConfig.domain}${p.src}`,
            description: p[lang],
          })),
        } : {}),
      },
      // dateModified lives on a WebPage node — schema.org does not define it
      // on Service.
      {
        '@type': 'WebPage',
        '@id': `${siteConfig.domain}${path}#webpage`,
        url: `${siteConfig.domain}${path}`,
        dateModified: modifiedDate,
        about: { '@id': ORG_ID },
      },
    ],
  };

  return (
    <>
      <SEOHead title={title} description={metaDesc} path={path} lang={lang} />
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </Head>
      <Header />
      <Breadcrumbs items={[
        { name: lang === 'fr' ? 'Accueil' : 'Home', href: lang === 'fr' ? '/fr' : '/' },
        { name: city }
      ]} />

      {/* Hero */}
      <section className="relative min-h-[500px] flex items-center">
        <Image
          src="/og-image.jpg"
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="flex items-center justify-center mb-6">
            <MapPin className="h-8 w-8 sm:h-10 sm:w-10 mr-3 text-green-300" />
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold">{r(lt.heroTitle)}</h1>
          </div>
          <p className="text-lg sm:text-xl text-gray-200 max-w-3xl mx-auto mb-10">
            {r(lt.heroSubtitle)}
          </p>
          <Link
            href={quoteUrl}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#2D5016] rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-xl"
          >
            {t.common.getFreeQuote} <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Main Content: Two columns */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left column */}
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                {r(lt.whyChooseTitle)}
              </h2>

              {/* Unique city paragraphs */}
              {cityContent.paragraphs.map((p, i) => (
                <p key={i} className="text-gray-600 text-lg mb-6 leading-relaxed"><RichText text={p} /></p>
              ))}

              {/* Authoritative source citation — link to the municipality's
                  own tree-bylaw/permit page (verified URLs only). */}
              {bylawLinks[location.slug] && (
                <p className="text-sm text-gray-500 mb-8 border-l-2 border-gray-200 pl-3">
                  {lang === 'fr' ? 'Source officielle : ' : 'Official source: '}
                  <a
                    href={bylawLinks[location.slug].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#2D5016] underline hover:no-underline"
                  >
                    {lang === 'fr'
                      ? `règlement sur les arbres — ${city}`
                      : `tree regulations — ${city}`}
                  </a>
                  {lang === 'en' && bylawLinks[location.slug].lang === 'fr' ? ' (in French)' : ''}
                </p>
              )}

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {lt.features.map((f: string) => (
                  <li key={f} className="flex items-center gap-3 text-gray-800">
                    <CheckCircle className="w-5 h-5 text-[#2D5016] flex-shrink-0" />
                    <span className="font-medium">{f}</span>
                  </li>
                ))}
              </ul>

              {/* Common Tree Species */}
              <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-8">
                <div className="flex items-center gap-2 mb-3">
                  <Leaf className="w-5 h-5 text-[#2D5016]" />
                  <h3 className="font-bold text-gray-900">{r(lt.commonTreeSpecies)}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {location.treeSpecies.map(species => (
                    <span key={species} className="px-3 py-1 bg-white border border-green-300 rounded-full text-sm text-gray-700 font-medium">
                      {species}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                <p className="text-gray-700">
                  <strong>{r(lt.footerStrong)}</strong>{' '}
                  {r(lt.footerText)}
                </p>
              </div>
            </div>

            {/* Right sidebar: Services */}
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 h-fit lg:sticky lg:top-32 shadow-sm">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                {r(lt.servicesTitle)}
              </h3>
              <div className="space-y-3">
                {serviceLinks.map(({ key, href, icon: Icon }) => (
                  <Link
                    key={key}
                    href={getLocalizedPath(href)}
                    className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm hover:shadow-md border border-transparent hover:border-[#2D5016] transition-all"
                  >
                    <Icon className="h-5 w-5 text-[#2D5016]" />
                    <span className="font-semibold text-gray-900">
                      {(t.services as Record<string, { title: string }>)[key].title}
                    </span>
                  </Link>
                ))}
              </div>
              <Link
                href={getLocalizedPath('/tree-removal-cost')}
                className="mt-4 flex items-center gap-3 p-4 rounded-xl border border-[#2D5016]/30 bg-[#2D5016]/5 hover:bg-[#2D5016]/10 transition-colors"
              >
                <DollarSign className="h-5 w-5 text-[#2D5016]" />
                <span className="font-semibold text-gray-900">
                  {lang === 'fr' ? `Combien coûte un abattage à ${city} ?` : `Tree removal cost in ${city}`}
                </span>
              </Link>
              <div className="mt-8 pt-6 border-t border-gray-200">
                <Link
                  href={`tel:${siteConfig.contact.phone}`}
                  className="flex items-center justify-center gap-2 w-full py-4 bg-red-600 text-white rounded-xl font-bold text-lg hover:bg-red-700 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  {siteConfig.contact.phoneDisplay}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Work */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <Wrench className="w-7 h-7 text-[#2D5016]" />
            <h2 className="text-3xl font-bold text-gray-900">{r(lt.recentWorkTitle)}</h2>
          </div>
          {location.photos && location.photos.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {location.photos.map((photo) => (
                <figure key={photo.src} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo[lang]}
                    width={photo.width}
                    height={photo.height}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="w-full h-auto"
                  />
                  <figcaption className="px-5 py-4 text-sm text-gray-700 leading-relaxed">
                    {photo[lang]}
                    <Link href={quoteUrl} className="block mt-3 font-semibold text-[#2D5016] underline">
                      {projectQuoteLabels[location.slug]?.[lang] ?? (lang === 'fr' ? `Demander une soumission à ${city}` : `Request a quote in ${city}`)}
                    </Link>
                    {location.slug === 'saint-lazare' && (
                      <Link href={getLocalizedPath('/emergency-services')} className="block mt-3 text-red-700 underline">
                        {lang === 'fr' ? 'Arbre tombé ? Urgence 24 h sur 24' : 'Fallen tree? Get 24-hour emergency help'}
                      </Link>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cityContent.recentWork.map((item, i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#2D5016] flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700 leading-relaxed">{item}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <HelpCircle className="w-7 h-7 text-[#2D5016]" />
            <h2 className="text-3xl font-bold text-gray-900">{r(lt.faqTitle)}</h2>
          </div>
          <div className="space-y-3">
            {cityContent.faqs.map((faq, i) => (
              <FaqItem key={i} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Nearby Cities */}
      <section className="py-12 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold mb-8">{r(lt.otherAreasTitle)}</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {location.nearby.map((nearbyCity) => {
              const slug = getLocationSlug(nearbyCity);
              return (
                <Link
                  key={slug}
                  href={getLocalizedPath(`/${slug}`)}
                  className="px-6 py-3 rounded-full border border-gray-600 hover:bg-[#2D5016] hover:border-[#2D5016] transition-colors font-medium"
                >
                  {nearbyCity}
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <LastUpdated date={modifiedDate} lang={lang} />
      <Footer />
    </>
  );
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: locations.map((l) => ({ params: { city: l.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps = ({ params }) => {
  const location = getLocation(params?.city as string);
  if (!location) return { notFound: true };
  return { props: { location } };
};
