import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold text-primary">HimanshiGhar</h1>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollToSection("about")}
            className="text-foreground hover:text-primary transition-colors font-medium"
          >
            About
          </button>
          <button
            onClick={() => scrollToSection("learn")}
            className="text-foreground hover:text-primary transition-colors font-medium"
          >
            Learn
          </button>
          <button
            onClick={() => scrollToSection("draft")}
            className="text-foreground hover:text-primary transition-colors font-medium"
          >
            Citizens' Draft
          </button>
          <button
            onClick={() => scrollToSection("involved")}
            className="text-foreground hover:text-primary transition-colors font-medium"
          >
            Get Involved
          </button>
          <Button
            onClick={() => scrollToSection("donate")}
            className="bg-primary text-primary-foreground hover:bg-accent transition-all shadow-lg"
          >
            Donate Now
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-background border-t border-border animate-fade-in">
          <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
            <button
              onClick={() => scrollToSection("about")}
              className="text-left text-foreground hover:text-primary transition-colors font-medium py-2"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("learn")}
              className="text-left text-foreground hover:text-primary transition-colors font-medium py-2"
            >
              Learn
            </button>
            <button
              onClick={() => scrollToSection("draft")}
              className="text-left text-foreground hover:text-primary transition-colors font-medium py-2"
            >
              Citizens' Draft
            </button>
            <button
              onClick={() => scrollToSection("involved")}
              className="text-left text-foreground hover:text-primary transition-colors font-medium py-2"
            >
              Get Involved
            </button>
            <Button
              onClick={() => scrollToSection("donate")}
              className="bg-primary text-primary-foreground hover:bg-accent transition-all"
            >
              Donate Now
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
