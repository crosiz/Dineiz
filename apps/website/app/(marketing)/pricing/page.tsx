import React from "react";
import { SEO_COPY } from "@/lib/seoCopy";
import { SeoIntroFaq } from "@/components/seo/SeoIntroFaq";
import { generateSEOMetadata, generateFAQSchema } from "@/lib/seo";
import { PLANS, PRICING_FAQS } from "@/lib/plans";
import { PricingClient } from "@/components/pricing/PricingClient";

export const metadata = generateSEOMetadata({
  title: SEO_COPY["/pricing"].title,
  description: SEO_COPY["/pricing"].description,
  keywords: ['restaurant POS price Pakistan', 'billing software price', 'POS system cost Pakistan'],
  canonical: 'https://dineiz.com/pricing',
});

// JSON-LD for pricing page (SaaS SoftwareApplication schema)
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: PLANS.map((plan, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'SoftwareApplication',
      name: `Dineiz ${plan.name}`,
      description: plan.tagline,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Android, iOS, Web, Windows',
      brand: {
        '@type': 'Brand',
        name: 'Dineiz'
      },
      offers: {
        '@type': 'Offer',
        price: plan.monthlyPrice !== null ? plan.monthlyPrice : '0',
        priceCurrency: 'PKR',
        availability: 'https://schema.org/InStock',
        url: 'https://dineiz.com/pricing'
      }
    }
  }))
};

export const dynamic = 'force-static';

export default function PricingPage() {
  const faqJsonLd = generateFAQSchema(PRICING_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <PricingClient />
      <SeoIntroFaq copy={SEO_COPY["/pricing"]} heading="POS software prices in Pakistan, explained" showFaq={false} />
    </>
  );
}

