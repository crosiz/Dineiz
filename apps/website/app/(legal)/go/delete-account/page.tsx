import React from "react";
import { generateSEOMetadata } from "@/lib/seo";
import { LegalDoc, type LegalSection } from "../_components/LegalDoc";

export const metadata = generateSEOMetadata({
  title: "Delete your Dineiz Go account",
  description: "How to delete your Dineiz Go account and all of its data, in the app or by email.",
  path: "/go/delete-account",
});

export const dynamic = "force-static";

const sections: LegalSection[] = [
  {
    title: "In the app (fastest)",
    list: ["Open Dineiz Go and sign in.", "Go to More → Delete account.", "Tap Delete everything to confirm."],
    body: [
      "This permanently deletes your restaurant, menu, dish photos, orders and sign-in. An active subscription is cancelled so you are not charged again; the current period is not refunded automatically (see Google Play's refund policy).",
    ],
  },
  {
    title: "Without the app",
    body: [
      "Email support@dineiz.com from any address with the subject \"Delete my Dineiz Go account\", and include the mobile number or Google email you sign in with. We confirm with you and delete the account within 30 days.",
    ],
  },
  {
    title: "What is deleted and what is kept",
    list: [
      "Deleted: your account, restaurant details, menu and dish photos, orders, riders, delivery areas, customer details you entered and SMS receipt logs.",
      "Kept: records we must keep by law (for example payment records held by Google Play) and crash reports for up to 90 days.",
    ],
  },
];

export default function DineizGoDeleteAccountPage() {
  return (
    <LegalDoc
      title="Delete your Dineiz Go account"
      updated="12 December 2026"
      intro="You can delete your Dineiz Go account and all of its data at any time."
      sections={sections}
    />
  );
}
