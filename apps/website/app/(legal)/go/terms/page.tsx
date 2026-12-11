import React from "react";
import { generateSEOMetadata } from "@/lib/seo";
import { LegalDoc, type LegalSection } from "../_components/LegalDoc";

export const metadata = generateSEOMetadata({
  title: "Dineiz Go Terms of Service",
  description: "The terms for using the Dineiz Go restaurant POS app, its free orders and its Basic and Pro subscriptions.",
  path: "/go/terms",
});

export const dynamic = "force-static";

const sections: LegalSection[] = [
  {
    title: "1. Your account",
    body: [
      "You sign in with a mobile number or a Google account you control. You are responsible for activity on your account and for keeping your phone secure. One restaurant per account.",
    ],
  },
  {
    title: "2. Free orders",
    body: ["New accounts can record a limited number of orders free of charge. The current number is shown in the app and may change."],
  },
  {
    title: "3. Subscriptions",
    body: [
      "To keep taking orders after the free ones, you need a Dineiz Go subscription bought through Google Play. Basic includes unlimited orders, receipts, kitchen slips, tokens, tables, delivery and reports. Pro includes everything in Basic plus dish photos on the order screen. Pro can be paid monthly or yearly.",
      "Prices are shown in the app, in your currency, before you buy. Subscriptions renew automatically at the end of each period until you cancel. You can cancel any time in Google Play → Payments & subscriptions; access continues until the end of the period you paid for.",
      "Moving from Basic to Pro takes effect straight away, and Google Play charges only the difference for the rest of the current period. Moving from Pro to Basic takes effect at your next renewal. Refunds follow Google Play's refund policy. If a renewal payment fails, Google Play may give a grace period; after it, paid features stop until payment succeeds. Your menu, orders and reports stay saved either way.",
    ],
  },
  {
    title: "4. Your data",
    body: [
      "You own the menu, order and customer data you enter. You allow us to store and process it only to provide the service. You are responsible for having a lawful basis to record your customers' details and for any messages you send them.",
    ],
  },
  {
    title: "5. Taxes and records",
    body: [
      "The app calculates totals with the tax rates you set. You are responsible for choosing the correct rates, issuing compliant invoices and meeting your obligations to FBR and provincial revenue authorities. Dineiz Go is not an FBR or PRA integrated fiscal device.",
    ],
  },
  {
    title: "6. Acceptable use",
    body: ["Do not misuse the service, try to get around the free limit or payments, reverse-engineer the app, or use it for anything unlawful."],
  },
  {
    title: "7. Availability",
    body: ["We work to keep the service running but cannot promise it will never be interrupted. Orders taken offline are synced when a connection is available."],
  },
  {
    title: "8. Liability",
    body: [
      "As far as the law allows, the service is provided \"as is\", and our total liability for any claim is limited to the amount you paid us in the 3 months before the claim.",
    ],
  },
  {
    title: "9. Ending",
    body: ["You can delete your account at any time (More → Delete account). We may suspend accounts that break these terms."],
  },
  {
    title: "10. Law and contact",
    body: [
      "These terms are governed by the laws of Pakistan, and the courts of Lahore have jurisdiction. Dineiz Go is provided by Crosiz Technologies, Lahore, Pakistan. Contact: support@dineiz.com.",
    ],
  },
];

export default function DineizGoTermsPage() {
  return (
    <LegalDoc
      title="Dineiz Go Terms of Service"
      updated="12 December 2026"
      intro="These terms are an agreement between you and Crosiz Technologies for the Dineiz Go app and service."
      sections={sections}
    />
  );
}
