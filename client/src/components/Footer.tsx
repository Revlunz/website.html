import { Link } from "wouter";
import { Phone, Mail, MapPin, Facebook } from "lucide-react";
import { APP_LOGO } from "@/const";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted text-muted-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <img src={APP_LOGO} alt="Tony Su Construction Limited" className="h-12 w-auto mb-4" />
            <p className="text-sm mb-4">
              Trusted in Levin for quality craftsmanship. Specializing in new builds and residential projects.
            </p>
            <a
              href="https://www.facebook.com/p/Tony-Su-Construction-Limited-100057281296802/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:opacity-80 transition-opacity"
            >
              <Facebook className="h-5 w-5" />
              <span className="text-sm">Follow us on Facebook</span>
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm hover:text-primary transition-colors">
                  Our Process
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-sm hover:text-primary transition-colors">
                  Portfolio
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm">
              <li>New Home Builds</li>
              <li>Renovations</li>
              <li>Home Extensions</li>
              <li>Kitchen & Bathroom Remodels</li>
              <li>Design & Build</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm">Levin, New Zealand<br />Palmerston North, New Zealand</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <a href="tel:+6421027569991" className="text-sm hover:text-primary transition-colors">
                  +64 210 275 6991
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <a
                  href="mailto:tonysu_constructionltd@hotmail.co.nz"
                  className="text-sm hover:text-primary transition-colors break-all"
                >
                  tonysu_constructionltd@hotmail.co.nz
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-8 pt-8 text-center text-sm">
          <p>© {currentYear} Tony Su Construction Limited. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
