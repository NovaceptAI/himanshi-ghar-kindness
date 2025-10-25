import { Instagram, Mail, Phone, MapPin, Facebook, Twitter } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Footer = () => {
  const location = useLocation();

  const scrollToSection = (id: string) => {
    if (location.pathname !== "/") {
      // If not on home page, navigate to home first
      window.location.href = `/#${id}`;
      return;
    }
    
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer id="contact" className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* About Section */}
          <div className="md:col-span-1">
            <h3 className="text-2xl font-bold mb-4 text-primary-foreground">
              HimanshiGhar
            </h3>
            <p className="text-background/80 text-sm leading-relaxed mb-4">
              Delhi's most comprehensive animal welfare organization. A citizens-led movement working 24/7 to rescue, protect, and advocate for every animal in need.
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com/himanshi.rao11"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-background/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://facebook.com/himanshighar"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-background/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://twitter.com/himanshighar"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 bg-background/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Twitter size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-primary-foreground">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <button
                  onClick={() => scrollToSection("our-work")}
                  className="text-background/80 hover:text-primary-foreground transition-colors block"
                >
                  About
                </button>
              </li>
              <li>
                <Link
                  to="/learn"
                  className="text-background/80 hover:text-primary-foreground transition-colors block"
                >
                  Learn
                </Link>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("draft")}
                  className="text-background/80 hover:text-primary-foreground transition-colors block"
                >
                  Citizens' Draft
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("involved")}
                  className="text-background/80 hover:text-primary-foreground transition-colors block"
                >
                  Get Involved
                </button>
              </li>
              <li>
                <Link
                  to="/news"
                  className="text-background/80 hover:text-primary-foreground transition-colors block"
                >
                  News
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="font-semibold mb-4 text-primary-foreground">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-primary-foreground mt-0.5 flex-shrink-0" />
                <span className="text-background/80">Delhi NCR, India</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-primary-foreground mt-0.5 flex-shrink-0" />
                <div>
                  <a
                    href="tel:1962"
                    className="text-background/80 hover:text-primary-foreground transition-colors block"
                  >
                    1962 (Emergency)
                  </a>
                  <span className="text-background/60 text-xs">24/7 Animal Helpline</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-primary-foreground mt-0.5 flex-shrink-0" />
                <div>
                  <a
                    href="mailto:contact@himanshighar.org"
                    className="text-background/80 hover:text-primary-foreground transition-colors block"
                  >
                    contact@himanshighar.org
                  </a>
                  <a
                    href="mailto:report@himanshighar.org"
                    className="text-background/80 hover:text-primary-foreground transition-colors block"
                  >
                    report@himanshighar.org
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Quick Actions */}
          <div>
            <h4 className="font-semibold mb-4 text-primary-foreground">Quick Actions</h4>
            <div className="space-y-3">
              <a
                href="tel:1962"
                className="bg-destructive text-destructive-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-destructive/90 transition-colors block text-center"
              >
                Report Emergency
              </a>
              <button
                onClick={() => scrollToSection("donate")}
                className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors block w-full"
              >
                Donate Now
              </button>
              <a
                href="mailto:volunteer@himanshighar.org"
                className="bg-background/10 text-background px-4 py-2 rounded-lg text-sm font-medium hover:bg-background/20 transition-colors block text-center"
              >
                Volunteer
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-background/70 text-sm italic mb-1">
                "Love first, facts next, action always."
              </p>
              <p className="text-background/60 text-xs">
                © 2025 HimanshiGhar Animal Welfare. All rights reserved.
              </p>
            </div>
            
            <div className="flex items-center gap-6 text-xs text-background/60">
              <span>🏥 24/7 Emergency Response</span>
              <span>🐕 20 Animals Rescued</span>
              <span>❤️ 3 Volunteers</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
