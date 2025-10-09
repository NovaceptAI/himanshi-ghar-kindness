import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-animals.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Rescued animals being cared for at HimanshiGhar"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/60 via-foreground/50 to-background/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-32 text-center animate-fade-in">
        <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
          Delhi's Animals,
          <br />
          <span className="text-secondary">Delhi's Family.</span>
        </h1>
        <p className="text-xl md:text-2xl text-primary-foreground/90 mb-12 max-w-3xl mx-auto font-light">
          Rescuing, teaching, and mobilizing citizens so every animal can live
          with dignity.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            onClick={() => scrollToSection("donate")}
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-accent text-lg px-8 py-6 shadow-xl hover:shadow-2xl transition-all"
          >
            Donate Now
          </Button>
          <Button
            onClick={() => window.open("mailto:report@himanshighar.org", "_blank")}
            size="lg"
            variant="outline"
            className="bg-primary-foreground/10 text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/20 text-lg px-8 py-6 backdrop-blur-sm"
          >
            Report Cruelty
          </Button>
          <Button
            onClick={() => scrollToSection("draft")}
            size="lg"
            variant="outline"
            className="bg-primary-foreground/10 text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/20 text-lg px-8 py-6 backdrop-blur-sm"
          >
            Read the Citizens' Draft
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary-foreground/50 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
