import { Star, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">
              Engineer&apos;s Home PG
            </h3>

            <p className="text-gray-400 mb-4">
              Your trusted home away from home since 2011.
            </p>

            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className="w-5 h-5 fill-amber-400 text-amber-400"
                  aria-hidden="true"
                />
              ))}
              <span className="ml-2 text-gray-300">4.7 Rating</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>

            <ul className="space-y-2">
              {[
                { label: "About Us", href: "#about" },
                { label: "Amenities", href: "#amenities" },
                { label: "Pricing", href: "#pricing" },
                { label: "Reviews", href: "#reviews" },
                { label: "Contact", href: "#contact-section" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-amber-400 transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Info</h3>

            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" aria-hidden="true" />
                <a
                  href="tel:9911320011"
                  className="hover:text-amber-400 transition-colors duration-300"
                >
                  +91 9911320011
                </a>
              </li>

              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" aria-hidden="true" />
                <a
                  href="mailto:engineershomepg@gmail.com"
                  className="hover:text-amber-400 transition-colors duration-300"
                >
                  engineershomepg@gmail.com
                </a>
              </li>

              <li className="flex items-start gap-2">
                <MapPin
                  className="w-4 h-4 mt-1 flex-shrink-0"
                  aria-hidden="true"
                />
                <span>Rohini Sector-22, New Delhi – 110099</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p>
            &copy; {currentYear} Engineer&apos;s Home PG. All rights reserved.
            | Open 24 Hours
          </p>
        </div>
      </div>
    </footer>
  );
}
