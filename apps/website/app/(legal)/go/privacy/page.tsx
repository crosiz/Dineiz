import React from "react";
import { generateSEOMetadata } from "@/lib/seo";
import { LegalDoc, type LegalSection } from "../_components/LegalDoc";

export const metadata = generateSEOMetadata({
  title: "Dineiz Go Privacy Policy",
  description: "What the Dineiz Go restaurant POS app collects, why, where it is stored and how to delete it.",
  path: "/go/privacy",
});

export const dynamic = "force-static";

const sections: LegalSection[] = [
  {
    title: "1. Who this applies to",
    body: [
      "Dineiz Go is used by restaurant owners and their staff. Restaurants can record details of their own customers on an order, for example a delivery address. For that customer data the restaurant decides what to record, and we store it on the restaurant's behalf.",
    ],
  },
  {
    title: "2. What we collect",
    list: [
      "Sign-in: your mobile number (to send a one-time SMS code), or, if you choose Continue with Google, the email address and name of your Google account.",
      "Restaurant details: name, phone, city, address, tax number, receipt text, receipt logo and Google review link, if you add them.",
      "Menu: categories, dishes, prices and, on the Pro plan, dish photos you take with the camera or choose from your gallery. Photos are reduced in size and stored with your account.",
      "Orders: items, totals, discounts, notes, how each order was paid (a label such as cash, card or online), tables, tokens, riders (name and phone) and delivery areas.",
      "Customer details you choose to enter on an order: name, phone, address and area.",
      "Subscription status from Google Play: plan, renewal date and whether it is active.",
      "Crash reports and diagnostics from Firebase Crashlytics: device model, Android version and an app installation ID.",
    ],
  },
  {
    title: "3. What stays on your phone",
    body: [
      "Printer settings and the best-seller list on the order screen are kept only on the phone. Orders are also saved on the phone so the app keeps working without internet, and upload when you are back online.",
    ],
  },
  {
    title: "4. What we do not collect",
    body: [
      "The app does not use your location, contacts, messages or microphone. The camera is used only when you tap Camera to photograph a dish. Payment card details for subscriptions are handled entirely by Google Play; we never receive them.",
    ],
  },
  {
    title: "5. Where data is stored",
    body: [
      "Account, restaurant, menu and order data is stored in Google Firebase (Cloud Firestore and Cloud Functions) in Google's asia-south1 (Mumbai) region. It is encrypted in transit and at rest.",
    ],
  },
  {
    title: "6. Who we share it with",
    body: ["We do not sell data or use it for advertising. We use these services only to run the app:"],
    list: [
      "Google Firebase: sign-in, database, server functions and crash reports.",
      "Google Play: subscriptions and payments.",
      "Photon by komoot (OpenStreetMap search): when you type a delivery area, the text you type is sent to suggest place names. No location or personal data is sent with it.",
      "An SMS provider, only if receipts by SMS are offered and you send one: the customer's number and the message text.",
    ],
  },
  {
    title: "7. How long we keep it",
    body: [
      "As long as your account exists. When you delete your account, your restaurant, menu, photos, orders and sign-in are deleted straight away from our database; any remaining copies are removed within 30 days, except records we must keep by law. Crash reports are kept for up to 90 days.",
    ],
  },
  {
    title: "8. Your choices and rights",
    body: [
      "You can view and change your restaurant data in the app and delete your account at any time: in the app under More → Delete account, or as described at dineiz.com/go/delete-account. For any question about your data, email support@dineiz.com.",
    ],
  },
  {
    title: "9. Children",
    body: ["Dineiz Go is a business tool for adults. It is not directed at anyone under 18."],
  },
  {
    title: "10. Changes and contact",
    body: [
      "We post changes on this page and update the date above. Dineiz Go is provided by Crosiz Technologies, Lahore, Pakistan. Contact: support@dineiz.com.",
    ],
  },
];

export default function DineizGoPrivacyPage() {
  return (
    <LegalDoc
      title="Dineiz Go Privacy Policy"
      updated="12 December 2026"
      intro="This policy explains what the Dineiz Go app collects, why, where it is kept and what you can do about it."
      sections={sections}
    />
  );
}
