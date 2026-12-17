import { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { PROGRAMMATIC_SEO_PAGES, INDEXABLE_PROGRAMMATIC_SEO_LIST, GOLDEN_CITY_SLUGS } from '@/content/programmaticSeoData';
import SolucaoClient from './SolucaoClient';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return INDEXABLE_PROGRAMMATIC_SEO_LIST.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = PROGRAMMATIC_SEO_PAGES[slug];

  if (!page) {
    return {
      title: 'Solução Não Encontrada',
    };
  }

  const canonicalUrl = `https://weblunar.com.br/solucoes/${page.slug}`;

  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: canonicalUrl,
      siteName: 'Web Lunar',
      type: 'website',
      locale: 'pt_BR',
      images: [{ url: '/printvolk.webp', width: 1902, height: 885, alt: page.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.metaTitle,
      description: page.metaDescription,
    },
  };
}

export default async function SolucaoPage({ params }: PageProps) {
  const { slug } = await params;
  const page = PROGRAMMATIC_SEO_PAGES[slug];

  if (!page) {
    notFound();
  }

  // Permanently redirect non-curated city-swapped doorway URLs to canonical niche or /servicos
  if (page.type === 'niche-city' && !GOLDEN_CITY_SLUGS.has(page.slug)) {
    const baseNicheSlug = page.slug.split('-em-')[0];
    if (PROGRAMMATIC_SEO_PAGES[baseNicheSlug]) {
      permanentRedirect(`/solucoes/${baseNicheSlug}`);
    }
    permanentRedirect('/solucoes');
  }
  if (page.type === 'service-city' && !GOLDEN_CITY_SLUGS.has(page.slug)) {
    permanentRedirect('/servicos');
  }

  const relatedPages = page.relatedSlugs
    .map((relSlug) => PROGRAMMATIC_SEO_PAGES[relSlug])
    .filter(
      (rel): rel is NonNullable<typeof rel> =>
        Boolean(rel) && (rel.type === 'niche' || rel.type === 'versus' || GOLDEN_CITY_SLUGS.has(rel.slug))
    );

  // Structured Data (Schema.org) for Google Search & AI Assistants (ChatGPT, Gemini, Perplexity)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: page.title,
        description: page.metaDescription,
        provider: {
          '@id': 'https://weblunar.com.br/#organization',
        },
        areaServed: page.cityName
          ? {
              '@type': 'City',
              name: page.cityName,
              containedInPlace: {
                '@type': 'State',
                name: page.stateCode,
              },
            }
          : {
              '@type': 'Country',
              name: 'Brasil',
            },
        url: `https://weblunar.com.br/solucoes/${page.slug}`,
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Início',
            item: 'https://weblunar.com.br',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Soluções',
            item: 'https://weblunar.com.br/solucoes',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: page.title,
            item: `https://weblunar.com.br/solucoes/${page.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SolucaoClient key={slug} page={page} relatedPages={relatedPages} />
    </>
  );
}
