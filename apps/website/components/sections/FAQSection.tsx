"use client";

import React from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

import { HOMEPAGE_FAQS } from "@/lib/faqs";

export function FAQSection() {
  return (
    <section className="bg-[#fafafa] py-20 lg:py-28 border-t border-gray-100" id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-brand-600 text-xs font-semibold mb-4">
            <HelpCircle size={14} className="text-brand-500" />
            Common Questions
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-base text-gray-500 max-w-xl mx-auto">
            Everything you need to know about Dineiz POS, offline billing, hardware compatibility, and WhatsApp AI ordering.
          </p>
        </div>

        <div className="flex flex-col gap-3.5">
          {HOMEPAGE_FAQS.map((item, index) => (
            <details
              key={index}
              className="group bg-white border border-gray-200 rounded-xl overflow-hidden shadow-xs hover:border-gray-300 transition-colors"
            >
              <summary className="flex items-center justify-between p-5 text-left text-[15px] sm:text-[16px] font-semibold text-gray-900 hover:text-brand-500 transition-colors cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <span className="pr-4">{item.question}</span>
                <ChevronDown
                  size={18}
                  className="text-gray-400 shrink-0 transition-transform duration-200 ease-out group-open:rotate-180"
                />
              </summary>
              <div className="px-5 pb-5 border-t border-gray-50 pt-3 text-[14px] text-gray-600 leading-relaxed">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
