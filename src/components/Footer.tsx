import { Instagram } from "lucide-react";

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-primary-foreground">
              HimanshiGhar
            </h3>
            <p className="text-background/80 text-sm leading-relaxed">
              A citizens-led movement for animal welfare in Delhi. Every animal
              deserves dignity.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-primary-foreground">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-background/80 hover:text-primary-foreground transition-colors"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("learn")}
                  className="text-background/80 hover:text-primary-foreground transition-colors"
                >
                  Learn
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("draft")}
                  className="text-background/80 hover:text-primary-foreground transition-colors"
                >
                  Citizens' Draft
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("involved")}
                  className="text-background/80 hover:text-primary-foreground transition-colors"
                >
                  Get Involved
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-primary-foreground">Contact</h4>
            <ul className="space-y-2 text-sm text-background/80">
              <li>Delhi, India</li>
              <li>
                <a
                  href="mailto:contact@himanshighar.org"
                  className="hover:text-primary-foreground transition-colors"
                >
                  contact@himanshighar.org
                </a>
              </li>
              <li>
                <a
                  href="mailto:rescue@himanshighar.org"
                  className="hover:text-primary-foreground transition-colors"
                >
                  rescue@himanshighar.org
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-primary-foreground">Follow Us</h4>
            <a
              href="https://instagram.com/himanshi.rao11"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-background/80 hover:text-primary-foreground transition-colors"
            >
              <Instagram size={20} />
              <span className="text-sm">@himanshi.rao11</span>
            </a>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center">
          <p className="text-background/70 text-sm italic mb-2">
            "Love first, facts next, action always."
          </p>
          <p className="text-background/60 text-xs">
            © 2025 HimanshiGhar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
