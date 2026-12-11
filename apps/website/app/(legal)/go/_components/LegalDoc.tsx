import React from "react";

export type LegalSection = {
  title: string;
  /** Paragraphs, then an optional bullet list. */
  body?: string[];
  list?: string[];
};

/** Dineiz Go legal pages, in the same layout as the other legal pages on dineiz.com. */
export function LegalDoc({ title, updated, intro, sections }: { title: string; updated: string; intro: string; sections: LegalSection[] }) {
  return (
    <section className="bg-white py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 pb-8 border-b border-gray-100">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-brand-500 mb-3">Legal · Dineiz Go app</span>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">{title}</h1>
          <p className="text-sm text-gray-400">Last updated: {updated}</p>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed mb-6">{intro}</p>
        <div className="prose prose-sm prose-gray max-w-none space-y-6">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="text-base font-bold text-gray-900 mb-2">{section.title}</h2>
              {section.body?.map((p) => (
                <p key={p} className="text-sm text-gray-600 leading-relaxed mb-2">
                  {p}
                </p>
              ))}
              {section.list ? (
                <ul className="list-disc pl-5 space-y-1">
                  {section.list.map((item) => (
                    <li key={item} className="text-sm text-gray-600 leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
