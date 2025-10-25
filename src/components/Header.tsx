import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Heart } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    if (location.pathname !== "/") {
      // If not on home page, navigate to home first
      window.location.href = `/#${id}`;
      return;
    }
    
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  const navItems = [
    { label: "About", action: () => scrollToSection("our-work"), isInternal: true },
    { label: "Learn", href: "/learn", isInternal: false },
    { label: "Medical Assistance", href: "/medical-assistance", isInternal: false },
    { label: "Animal Welfare Bill", href: "/animal-welfare-bill", isInternal: false },
    { label: "News", href: "/news", isInternal: false },
    { label: "Get Involved", action: () => scrollToSection("involved"), isInternal: true },
    { label: "Contact", action: () => scrollToSection("contact"), isInternal: true }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <Heart className="w-6 h-6 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-primary">HimanshiGhar</h1>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-6">
          {navItems.map((item, index) => (
            <div key={index}>
              {item.isInternal ? (
                <button
                  onClick={item.action}
                  className="text-foreground hover:text-primary transition-colors font-medium"
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  to={item.href!}
                  className="text-foreground hover:text-primary transition-colors font-medium"
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* Donate Button - Responsive */}
        <div className="flex items-center gap-2">
          {/* Desktop Donate Button */}
          <Button
            onClick={() => scrollToSection("donate")}
            className="hidden sm:flex bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl px-6"
          >
            <Heart className="w-4 h-4 mr-2" />
            Donate Now
          </Button>
          
          {/* Mobile Donate Button - Icon Only */}
          <Button
            onClick={() => scrollToSection("donate")}
            size="sm"
            className="sm:hidden bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-lg p-2"
          >
            <Heart className="w-4 h-4" />
          </Button>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-foreground ml-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-background/95 backdrop-blur-md border-t border-border animate-fade-in">
          <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
            {navItems.map((item, index) => (
              <div key={index}>
                {item.isInternal ? (
                  <button
                    onClick={() => {
                      item.action!();
                      setIsMobileMenuOpen(false);
                    }}
                    className="text-left text-foreground hover:text-primary transition-colors font-medium py-2 w-full"
                  >
                    {item.label}
                  </button>
                ) : (
                  <Link
                    to={item.href!}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-left text-foreground hover:text-primary transition-colors font-medium py-2 block"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            
            {/* Donate Button in Mobile Menu */}
            <Button
              onClick={() => {
                scrollToSection("donate");
                setIsMobileMenuOpen(false);
              }}
              className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-lg mt-4 w-full"
            >
              <Heart className="w-4 h-4 mr-2" />
              Donate Now
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
