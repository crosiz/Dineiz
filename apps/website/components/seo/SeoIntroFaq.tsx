import React from "react";
import Link from "next/link";
import type { SeoCopy } from "@/lib/seoCopy";

// Renders [text](/path) links inside plain copy as Next links.
function Rich({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      <Link key={i++} href={m[2]} className="text-brand-600 font-semibold hover:underline">
        {m[1]}
      </Link>
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

const plain = (t: string) => t.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");

export function SeoIntroFaq({
  copy,
  heading,
  faqHeading = "Frequently asked questions",
  showFaq = true,
}: {
  copy: SeoCopy;
  heading: string;
  faqHeading?: string;
  showFaq?: boolean;
}) {
  const faqs = showFaq ? copy.faqs : [];
  return (
    <section className="py-16 bg-white border-t border-gray-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight mb-5">{heading}</h2>
        {copy.intro.map((p, i) => (
          <p key={i} className="text-gray-700 leading-relaxed mb-4">
            <Rich text={p} />
          </p>
        ))}
        {faqs.length > 0 && (
          <>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight mt-12 mb-4">{faqHeading}</h2>
            <div className="space-y-3">
              {faqs.map(([q, a]) => (
                <details key={q} className="rounded-xl border border-gray-200 p-4">
                  <summary className="cursor-pointer font-semibold text-gray-900">{q}</summary>
                  <p className="mt-2 text-gray-600">
                    <Rich text={a} />
                  </p>
                </details>
              ))}
            </div>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: faqs.map(([q, a]) => ({
                    "@type": "Question",
                    name: q,
                    acceptedAnswer: { "@type": "Answer", text: plain(a) },
                  })),
                }),
              }}
            />
          </>
        )}
      </div>
    </section>
  );
}
