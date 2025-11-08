import { Phone, Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center relative h-20 w-60">
              <Image
                src={"/SVG-FILES/1-02.svg"}
                alt="REMOLDS - Affordable Repairs. Remarkable Results"
                fill
                className="object-cover absolute"
              />
            </Link>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            {[
              { href: "/about", label: "About" },
              { href: "/services", label: "Services" },
              { href: "/why-choose-us", label: "Why Choose Us" },
              { href: "/gallery", label: "Gallery" },
              { href: "/contact", label: "Contact" },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-gray-700 hover:text-secondary transition-colors"
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a
              href="tel:+1234567890"
              className="flex items-center gap-2 bg-secondary text-white hover:bg-secondary/80 px-4 py-2 rounded-sm"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline">(123) 456-7890</span>
              <span className="sm:hidden">Call</span>
            </a>
            <button title="menu button" type="button" className="md:hidden">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
