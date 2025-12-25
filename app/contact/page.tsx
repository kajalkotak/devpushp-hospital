// app/contact/page.tsx

import ContactForm from "../components/ContactForm";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Us | Devpushp Diva Hospital",
  description:
    "Get in touch with Devpushp Diva Hospital for appointments, consultations, and women’s healthcare services.",
};

export default function ContactPage() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-center text-gray-900">
          Contact Us
        </h1>

        <p className="mt-4 text-center text-gray-600">
          We are here to help you. Reach out for appointments or any queries.
        </p>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* CONTACT INFO */}
          <div className="space-y-6">
            {/* ADDRESS */}
            <div>
              <h3 className="text-xl font-semibold">📍 Address</h3>
              <a
                href="https://www.google.com/maps?q=Devpushp+Diva+Hospital+Ahmedabad"
                target="_blank"
                className="mt-2 block text-gray-600 hover:text-blue-500 transition"
              >
                Devpushp Diva Hospital, Ahmedabad, Gujarat
              </a>
            </div>

            {/* PHONE */}
            <div>
              <h3 className="text-xl font-semibold">📞 Phone</h3>
              <a
                href="tel:+919876543210"
                className="mt-2 block text-gray-600 hover:text-blue-500 transition"
              >
                +91 98765 43210
              </a>
            </div>

            {/* EMAIL */}
            <div>
              <h3 className="text-xl font-semibold">📧 Email</h3>
              <a
                href="mailto:info@devpushpdivahospital.com"
                className="mt-2 block text-gray-600 hover:text-blue-500 transition"
              >
                info@devpushpdivahospital.com
              </a>
            </div>

            {/* MAP */}
            <div className="mt-6 rounded-2xl overflow-hidden shadow-md">
              <iframe
                src="https://www.google.com/maps?q=Ahmedabad&output=embed"
                width="100%"
                height="250"
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* FORM */}
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
