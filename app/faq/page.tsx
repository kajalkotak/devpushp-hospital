// app/faq/page.tsx

import FAQAccordion from "../components/FAQAccordion";
import { faqs } from "../data/faqData";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQs | Devpushp Diva Hospital",
  description:
    "Find answers to frequently asked questions about services, appointments, maternity care, and fertility treatments at Devpushp Diva Hospital.",
};

export default function FAQPage() {
  return (

    
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-center text-gray-900">
          Frequently Asked Questions
        </h1>

        <p className="mt-4 text-center text-gray-600">
          Clear answers to common questions about our hospital, services, and
          patient care.
        </p>

        <div className="mt-12">
          <FAQAccordion faqs={faqs} />
        </div>
      </div>
    </section>
  );
}
