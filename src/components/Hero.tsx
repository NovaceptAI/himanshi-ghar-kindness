import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, BookOpen, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import heroImageWebP from "@/assets/hero-animals-optimized.webp";
import heroImageJPG from "@/assets/hero-animals-optimized.jpg";

const Hero = () => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Preload the image
  useEffect(() => {
    const img = new Image();
    img.onload = () => setImageLoaded(true);
    img.onerror = () => setImageError(true);
    img.src = heroImageJPG; // Use JPEG as fallback for preloading
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const actionCards = [
    {
      icon: Heart,
      title: "What is Himanshi Ghar",
      description: "Learn about our mission to protect and rescue animals across Delhi",
      action: () => scrollToSection("our-work"),
      bgColor: "bg-primary/20 border-primary/30 hover:bg-primary/30"
    },
    {
      icon: BookOpen,
      title: "Animal Law Draft",
      description: "Read the Citizens' Draft for stronger animal protection laws",
      action: () => window.location.href = "/animal-welfare-bill",
      bgColor: "bg-accent/20 border-accent/30 hover:bg-accent/30"
    },
    {
      icon: AlertTriangle,
      title: "Medical Assistance",
      description: "Find nearby hospitals, ambulances, and veterinary services",
      action: () => window.location.href = "/medical-assistance",
      bgColor: "bg-destructive/20 border-destructive/30 hover:bg-destructive/30"
    }
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        {/* Loading placeholder */}
        <div 
          className={`absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 transition-opacity duration-1000 ${
            imageLoaded ? 'opacity-0' : 'opacity-100'
          }`}
        />
        
        {/* Actual image with WebP support */}
        <picture>
          <source srcSet={heroImageWebP} type="image/webp" />
          <img
            src={heroImageJPG}
            alt="Rescued animals being cared for at HimanshiGhar"
            className={`w-full h-full object-cover transition-opacity duration-1000 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
          />
        </picture>
        
        {/* Fallback for image error */}
        {imageError && (
          <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/30" />
        )}
        
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/70 via-foreground/60 to-background/95" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-32 text-center animate-fade-in">
        {/* Main Heading */}
        <div className="mb-16">
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            Every Animal
            <br />
            <span className="text-secondary">Deserves Love.</span>
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto font-light">
            Join Delhi's largest animal welfare movement. Rescue, protect, and advocate for our city's most vulnerable beings.
          </p>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          {actionCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Card 
                key={index}
                className={`${card.bgColor} backdrop-blur-sm cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl border-2`}
                onClick={card.action}
              >
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-background/20 rounded-full flex items-center justify-center">
                    <Icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold text-primary-foreground mb-3">
                    {card.title}
                  </h3>
                  <p className="text-primary-foreground/80 text-sm">
                    {card.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Secondary Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            onClick={() => scrollToSection("donate")}
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-10 py-6 shadow-xl hover:shadow-2xl transition-all"
          >
            Donate Now
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="bg-primary-foreground/10 text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/20 text-lg px-10 py-6 backdrop-blur-sm"
          >
            <Link to="/news">Latest News</Link>
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary-foreground mb-2">20</div>
            <div className="text-primary-foreground/80 text-sm">Animals Rescued</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary-foreground mb-2">10</div>
            <div className="text-primary-foreground/80 text-sm">Adoptions</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary-foreground mb-2">3</div>
            <div className="text-primary-foreground/80 text-sm">Volunteers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary-foreground mb-2">2</div>
            <div className="text-primary-foreground/80 text-sm">Years Active</div>
          </div>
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
