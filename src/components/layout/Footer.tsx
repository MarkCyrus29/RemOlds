"use client";

import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  const serviceAreas = [
    "Wilmington, NC",
    "-----",
    "-----",
    "-----",
    "-----",
    "-----",
    "-----",
  ];

  const quickLinks = [
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/why-choose-us", label: "Why Choose Us" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
  ];

  const socials = [
    {
      name: "Facebook",
      href: "https://facebook.com",
      icon: <Facebook className="w-5 h-5" />,
      color: "hover:bg-[#1877F2]",
    },
    {
      name: "Instagram",
      href: "https://instagram.com",
      icon: <Instagram className="w-5 h-5" />,
      color: "hover:bg-[#E4405F]",
    },
    {
      name: "Nextdoor",
      href: "https://nextdoor.com",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
        </svg>
      ),
      color: "hover:bg-[#00B246]",
    },
    {
      name: "Google Business",
      href: "https://google.com/business",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
        </svg>
      ),
      color: "hover:bg-[#4285F4]",
    },
  ];

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo + Contact */}
          <div>
            <div className="relative h-24 w-auto mb-4 aspect-160/60">
              <Image
                src="/SVG-FILES/1-02.svg"
                alt="REMOLDS - Affordable Repairs. Remarkable Results"
                fill
                className="object-cover brightness-0 invert"
                priority
              />
            </div>

            <div className="space-y-3 ml-6">
              <Link
                href="tel:+1234567890"
                className="flex items-center gap-2 hover:text-[#8DBED9] transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>(123) 456-7890</span>
              </Link>
              <Link
                href="mailto:info@remoldsllc.com"
                className="flex items-center gap-2 hover:text-[#8DBED9] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>info@remoldsllc.com</span>
              </Link>
            </div>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="text-xl mb-4 font-semibold text-white!">
              Service Areas
            </h3>
            <ul className="space-y-2">
              {serviceAreas.map((area, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-gray-300!"
                >
                  <MapPin className="w-4 h-4 mt-1 shrink-0" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl mb-4 font-semibold text-white!">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map(({ label, href }, index) => (
                <li key={index}>
                  <Link
                    href={href}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-xl mb-4 font-semibold text-white!">
              Connect With Us
            </h3>
            <div className="flex gap-4">
              {socials.map(({ name, href, icon, color }, index) => (
                <Link
                  key={index}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className={`bg-white/10 p-3 rounded-full transition-colors ${color}`}
                >
                  {icon}
                </Link>
              ))}
            </div>
            <p className="text-gray-400! text-sm mt-4">
              Hours: 8:00 AM - Midnight
              <br />
              Available 7 days a week
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-6 mt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400! text-sm">
              © {new Date().getFullYear()} Remold LLC. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              {["Privacy Policy", "Terms of Service"].map((text, index) => (
                <Link
                  key={index}
                  href={`#${text.toLowerCase().replace(/\s+/g, "-")}`}
                  className="text-gray-400! hover:text-white transition-colors"
                >
                  {text}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
