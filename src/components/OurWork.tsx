import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Ambulance, Utensils, Stethoscope, Scale, Megaphone, Home, Heart, Users } from "lucide-react";

const OurWork = () => {
  const work = [
    {
      icon: Ambulance,
      title: "Emergency Rescues",
      description:
        "24/7 emergency response for injured, abandoned, and abused animals across Delhi NCR.",
      stats: "20 animals rescued",
      color: "text-red-600 bg-red-50"
    },
    {
      icon: Heart,
      title: "Stories of Hope",
      description:
        "Rehabilitation and recovery journeys that inspire and show the power of compassion.",
      stats: "10 success stories",
      color: "text-pink-600 bg-pink-50"
    },
    {
      icon: Megaphone,
      title: "Awareness Events",
      description:
        "Educational campaigns, school programs, and community outreach for compassionate living.",
      stats: "25+ events annually",
      color: "text-blue-600 bg-blue-50"
    },
    {
      icon: Users,
      title: "Community Protests",
      description:
        "Peaceful demonstrations and advocacy for stronger animal protection laws and enforcement.",
      stats: "8+ protests organized",
      color: "text-purple-600 bg-purple-50"
    },
    {
      icon: Stethoscope,
      title: "Medical Help",
      description:
        "Veterinary care, surgeries, vaccinations, and ongoing treatment for all rescues.",
      stats: "50+ treatments",
      color: "text-green-600 bg-green-50"
    },
    {
      icon: Home,
      title: "Shelter Work",
      description:
        "Safe spaces, daily feeding programs, and foster care networks across the city.",
      stats: "5 shelters supported",
      color: "text-orange-600 bg-orange-50"
    },
  ];

  return (
    <section id="our-work" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            What Himanshi Ghar Does
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From emergency rescues to long-term rehabilitation, we're Delhi's most comprehensive animal welfare organization. 
            Every action we take is driven by compassion and the belief that every life matters.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {work.map((item, index) => (
            <Card
              key={index}
              className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in border-border overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className={item.color}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-white rounded-full p-3 shadow-md">
                      <item.icon className="text-current" size={28} />
                    </div>
                    <CardTitle className="text-xl text-current">{item.title}</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {item.description}
                </p>
                <div className="text-lg font-bold text-primary">
                  {item.stats}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Impact Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12">
          <div className="text-center p-6 bg-card rounded-lg shadow-sm">
            <div className="text-3xl font-bold text-primary mb-2">2</div>
            <div className="text-sm text-muted-foreground">Years of Service</div>
          </div>
          <div className="text-center p-6 bg-card rounded-lg shadow-sm">
            <div className="text-3xl font-bold text-primary mb-2">20</div>
            <div className="text-sm text-muted-foreground">Lives Saved</div>
          </div>
          <div className="text-center p-6 bg-card rounded-lg shadow-sm">
            <div className="text-3xl font-bold text-primary mb-2">3</div>
            <div className="text-sm text-muted-foreground">Active Volunteers</div>
          </div>
          <div className="text-center p-6 bg-card rounded-lg shadow-sm">
            <div className="text-3xl font-bold text-primary mb-2">24/7</div>
            <div className="text-sm text-muted-foreground">Emergency Response</div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-8">
          <h3 className="text-2xl font-bold mb-4 text-foreground">
            Be Part of Our Mission
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Every animal we save, every life we transform, every law we help change - 
            it's all possible because of amazing people like you who care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90"
              onClick={() => {
                const element = document.getElementById("involved");
                element?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Get Involved
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => {
                const element = document.getElementById("donate");
                element?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Support Our Work
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurWork;
