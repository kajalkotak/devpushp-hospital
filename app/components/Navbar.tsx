// app/components/Navbar.tsx
"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-500 text-white sticky top-0 z-50 shadow-sm ">
      <div className="flex justify-between items-center p-6">
        <div className="text-xl font-bold">Devpushp Diva Hospital</div>

        {/* DESKTOP MENU */}
        <div className="hidden lg:flex space-x-6 items-center text-lg">
          <Link href="/">Home</Link>
          <Link href="/about-us">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/contact">Contact</Link>

          <Link href="/contact" className="bg-red-500 px-4 py-2 rounded-lg">
            Book Appointment
          </Link>
        </div>

        {/* HAMBURGER ICON */}
        <button
          className="lg:hidden relative w-8 h-6"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span
            className={`absolute left-0 top-0 w-full h-[3px] bg-white transition-all duration-300
            ${isOpen ? "rotate-45 top-3" : ""}`}
          />
          <span
            className={`absolute left-0 top-3 w-full h-[3px] bg-white transition-all duration-300
            ${isOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`absolute left-0 top-6 w-full h-[3px] bg-white transition-all duration-300
            ${isOpen ? "-rotate-45 top-3" : ""}`}
          />
        </button>
      </div>

      {/* SLIDE MENU */}
      <div
        className={`lg:hidden bg-white text-black overflow-hidden transition-all duration-300 ease-in-out
        ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="flex flex-col px-6 py-4 text-lg space-y-4">
          <Link href="/" onClick={() => setIsOpen(false)}>
            Home
          </Link>
          <Link href="/about-us" onClick={() => setIsOpen(false)}>
            About
          </Link>
          <Link href="/services" onClick={() => setIsOpen(false)}>
            Services
          </Link>
          <Link href="/gallery" onClick={() => setIsOpen(false)}>
            Gallery
          </Link>
          <Link href="/faq" onClick={() => setIsOpen(false)}>
            FAQ
          </Link>
          <Link href="/contact" onClick={() => setIsOpen(false)}>
            Contact
          </Link>

          <button className="bg-red-500 text-white px-4 py-2 rounded-lg">
            Book Appointment
          </button>
        </div>
      </div>
    </nav>
  );
}
