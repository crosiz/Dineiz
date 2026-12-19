import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { ValueStrip } from "@/components/sections/ValueStrip";
import { CoreFeatures } from "@/components/sections/CoreFeatures";
import { AudienceSolutions } from "@/components/sections/AudienceSolutions";
import { ProductCards } from "@/components/sections/ProductCards";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { OfflineFirst } from "@/components/sections/OfflineFirst";
import { FAQSection } from "@/components/sections/FAQSection";
import { HOMEPAGE_FAQS } from "@/lib/faqs";
import { PricingPreview } from "@/components/sections/PricingPreview";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { generateSEOMetadata, generateFAQSchema, generateWebSiteSchema } from "@/lib/seo";

export const metadata = generateSEOMetadata({
  title: "Dineiz: Restaurant POS Software in Pakistan That Works Offline",
  description:
    "Restaurant POS and billing software made in Islamabad for restaurants, cafés, dhabas and food carts in Pakistan. Keeps billing when the internet drops. Free plan, paid plans from PKR 1,999 a month.",
  path: "/",
});

export const dynamic = 'force-static';

export default function Homepage() {
  const websiteSchema = generateWebSiteSchema();
  const faqJsonLd = generateFAQSchema(HOMEPAGE_FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HeroSection />
      <ValueStrip />
      <CoreFeatures />
      <AudienceSolutions />
      <ProductCards />
      <HowItWorks />
      <OfflineFirst />
      <FAQSection />
      <PricingPreview />
      <FinalCTASection />
    </>
  );
}
