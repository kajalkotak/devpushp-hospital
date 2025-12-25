// app/components/footer.tsx

// app/components/Footer.tsx

import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* TOP FOOTER */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* ABOUT */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Devpushp Diva Hospital
          </h3>
          <p className="text-gray-400 leading-relaxed">
            A trusted women’s healthcare hospital providing expert gynecology,
            maternity, fertility, and advanced surgical care with compassion.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-3">
            <li>
              <Link href="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-white">
                Services
              </Link>
            </li>
            <li>
              <Link href="/blogs" className="hover:text-white">
                Blogs
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="hover:text-white">
                Gallery
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* SERVICES */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">
            Our Services
          </h4>
          <ul className="space-y-3">
            <li>Gynecology Care</li>
            <li>Maternity Services</li>
            <li>Fertility Treatment</li>
            <li>Pediatric Care</li>
            <li>Laparoscopy Surgery</li>
            <li>Diagnostics & Ultrasound</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <MapPin size={20} />
              <span>Devpushp Diva Hospital, Bengaluru, Karnataka</span>
            </li>
            <li className="flex gap-3">
              <Phone size={20} />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex gap-3">
              <Mail size={20} />
              <span>info@devpushpdivahospital.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-gray-700 py-6 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Devpushp Diva Hospital. All Rights
        Reserved.
      </div>
    </footer>
  );
}
