import { GetStaticPaths, GetStaticProps } from 'next';
import Link from 'next/link';
import Head from 'next/head';
import Image from 'next/image';
import { Calendar, Clock, User, ArrowLeft, Phone, ArrowRight } from 'lucide-react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import SEOHead from '../../components/SEOHead';
import Breadcrumbs from '../../components/Breadcrumbs';
import RichText from '../../components/RichText';
import { useLanguage } from '../../lib/useLanguage';
import { bylawLinks } from '../../data/bylawLinks';
import { ORG_ID, siteConfig } from '../../lib/seo';
import { blogPosts, BlogPost } from '../../data/blogPosts';

interface Props {
  post: BlogPost;
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = blogPosts.map((post) => ({ params: { slug: post.slug } }));
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const post = blogPosts.find((p) => p.slug === params?.slug);
  if (!post) return { notFound: true };
  return { props: { post } };
};

export default function BlogPostPage({ post }: Props) {
  const { lang, t, getLocalizedPath } = useLanguage();
  const isFr = lang === 'fr';
  const content = post[lang];
  const body = content.body || [content.excerpt];

  // Google cuts titles off around 60 characters: long posts carry a shorter
  // seoTitle for the <title> tag, while the H1 keeps the full title.
  const pageTitle = content.seoTitle ?? `${content.title} | Brandse`;

  const articleUrl = new URL(getLocalizedPath(`/blog/${post.slug}`), siteConfig.domain).href;
  const articleSchema = {
    "inLanguage": isFr ? 'fr-CA' : 'en-CA',
    "url": articleUrl,
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": content.title,
    "description": content.metaDescription,
    "image": new URL(post.image, siteConfig.domain).href,
    "datePublished": post.date,
    "dateModified": post.updated ?? post.date,
    "author": {
      "@type": "Person",
      "name": post.author,
      "jobTitle": "Founder & Owner",
      "worksFor": { "@id": ORG_ID },
    },
    "publisher": {
      "@type": "Organization",
      "name": "Service d'Arbres Brandse Inc",
      "@id": ORG_ID,
      "logo": {
        "@type": "ImageObject",
        "url": siteConfig.logo,
      },
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": articleUrl,
    },
  };

  // Find adjacent posts for navigation
  const idx = blogPosts.findIndex((p) => p.slug === post.slug);
  const prevPost = idx > 0 ? blogPosts[idx - 1] : null;
  const nextPost = idx < blogPosts.length - 1 ? blogPosts[idx + 1] : null;

  return (
    <>
      <SEOHead
        title={pageTitle}
        description={content.metaDescription}
        path={getLocalizedPath(`/blog/${post.slug}`)}
        image={post.image}
        lang={lang}
      />
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
      </Head>

      <Header />
      <Breadcrumbs
        items={[
          { name: isFr ? 'Accueil' : 'Home', href: getLocalizedPath('/') },
          { name: isFr ? 'Blogue' : 'Blog', href: getLocalizedPath('/blog') },
          { name: content.title },
        ]}
      />

      <main>
        {/* Hero — content-driven height with the image filling behind it, so
            long titles always stay on the darkened photo (the old fixed-height
            + negative-margin layout let long titles spill white-on-white). */}
        <section className="relative bg-gray-800">
          <Image
            src={post.image}
            alt={content.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/40 to-black/20" />
          <div className="relative max-w-3xl mx-auto px-4 pt-36 sm:pt-44 pb-10">
            <span className="inline-block bg-[#2D5016] text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">
              {post.category}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight drop-shadow-lg">
              {content.title}
            </h1>
          </div>
        </section>

        {/* Meta */}
        <section className="bg-white border-b border-gray-100">
          <div className="max-w-3xl mx-auto px-4 py-4 flex flex-wrap items-center gap-6 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <User className="w-4 h-4" />
              {post.author}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {new Date(post.date + 'T00:00:00').toLocaleDateString(
                isFr ? 'fr-CA' : 'en-CA',
                { year: 'numeric', month: 'long', day: 'numeric' }
              )}
            </span>
            {post.updated && (
              <span>
                {isFr ? 'Mis à jour le ' : 'Updated '}
                {new Date(post.updated + 'T00:00:00').toLocaleDateString(
                  isFr ? 'fr-CA' : 'en-CA',
                  { year: 'numeric', month: 'long', day: 'numeric' }
                )}
              </span>
            )}
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {post.readingTime}
            </span>
          </div>
        </section>

        {/* Article Body */}
        <article className="py-12 bg-white">
          <div className="max-w-3xl mx-auto px-4">
            <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-600 prose-p:leading-relaxed">
              {body.map((paragraph, i) => {
                // Split on markdown headings
                const parts = paragraph.split(/^(## .+)$/m);
                return parts.map((part, j) => {
                  if (part.startsWith('## ')) {
                    return (
                      <h2
                        key={`${i}-${j}`}
                        className="text-2xl font-bold text-gray-900 mt-10 mb-4"
                      >
                        {part.replace('## ', '')}
                      </h2>
                    );
                  }
                  if (part.trim()) {
                    return (
                      <p
                        key={`${i}-${j}`}
                        className="text-gray-600 leading-relaxed mb-6 text-lg"
                      >
                        <RichText text={part.trim()} />
                      </p>
                    );
                  }
                  return null;
                });
              })}
            </div>
          </div>
          {post.slug === 'tree-removal-permits-pointe-claire-dorval-beaconsfield' && (
            <aside className="max-w-3xl mx-auto px-4 mt-6">
              <h2 className="font-semibold">{isFr ? 'Sources municipales' : 'Municipal sources'}</h2>
              {['pointe-claire', 'dorval', 'beaconsfield'].map(slug => (
                <a className="inline-block py-3 mr-5 underline text-[#2D5016]" key={slug}
                  href={bylawLinks[slug].url}>{slug.split('-').map(s => s[0].toUpperCase() + s.slice(1)).join('-')}</a>
              ))}
            </aside>
          )}
        </article>

        {/* Author bio — real authorship signal (E-E-A-T / AEO) */}
        <section className="bg-white pb-12">
          <div className="max-w-3xl mx-auto px-4">
            <div className="flex items-start gap-4 bg-gray-50 rounded-2xl border border-gray-100 p-6">
              <div className="w-14 h-14 rounded-full bg-[#2D5016] text-white flex items-center justify-center font-bold text-xl shrink-0">
                CB
              </div>
              <div>
                <p className="font-semibold text-gray-900">Connor Brandse</p>
                <p className="text-sm text-gray-500 mb-2">
                  {isFr ? 'Fondateur et propriétaire, Service d\'Arbres Brandse Inc' : 'Founder & Owner, Service d\'Arbres Brandse Inc'}
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {isFr
                    ? 'Connor dirige Service d\'Arbres Brandse, une entreprise d\'arboriculture licenciée et assurée CNESST basée à Saint-Lazare. Depuis 2020, lui et son équipe offrent l\'abattage, l\'élagage, l\'essouchage et le service d\'urgence 24/7 dans 23 communautés de l\'Ouest-de-l\'Île et de Vaudreuil-Soulanges.'
                    : 'Connor runs Service d\'Arbres Brandse, a licensed, CNESST-insured tree service based in Saint-Lazare. Since 2020, he and his crew have provided tree removal, pruning, stump grinding, and 24/7 emergency service across 23 communities in the West Island and Vaudreuil-Soulanges.'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Post Navigation */}
        <section className="bg-gray-50 py-12 border-t border-gray-100">
          <div className="max-w-3xl mx-auto px-4">
            <div className="flex justify-between items-start gap-4">
              {prevPost ? (
                <Link
                  href={getLocalizedPath(`/blog/${prevPost.slug}`)}
                  className="group flex-1"
                >
                  <span className="text-sm text-gray-500 flex items-center gap-1 mb-1">
                    <ArrowLeft className="w-4 h-4" />
                    {isFr ? 'Article précédent' : 'Previous'}
                  </span>
                  <span className="text-[#2D5016] font-semibold group-hover:underline">
                    {prevPost[lang].title}
                  </span>
                </Link>
              ) : (
                <div className="flex-1" />
              )}
              {nextPost ? (
                <Link
                  href={getLocalizedPath(`/blog/${nextPost.slug}`)}
                  className="group flex-1 text-right"
                >
                  <span className="text-sm text-gray-500 flex items-center justify-end gap-1 mb-1">
                    {isFr ? 'Article suivant' : 'Next'}
                    <ArrowRight className="w-4 h-4" />
                  </span>
                  <span className="text-[#2D5016] font-semibold group-hover:underline">
                    {nextPost[lang].title}
                  </span>
                </Link>
              ) : (
                <div className="flex-1" />
              )}
            </div>
          </div>
        </section>
</main>

      <Footer />
    </>
  );
}
