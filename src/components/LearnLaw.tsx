import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Scale, TreePine, Shield, BookOpen, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const LearnLaw = () => {
  const laws = [
    {
      icon: Scale,
      title: "PCA Act, 1960",
      description: "Foundation of animal rights in India",
      details:
        "The Prevention of Cruelty to Animals Act protects all animals from unnecessary pain. You have the right to seek medical assistance for animals in need and ensure their welfare.",
      color: "text-primary",
      bgColor: "bg-primary/10",
      borderColor: "border-primary/20"
    },
    {
      icon: Shield,
      title: "Wildlife Protection Act",
      description: "Safeguarding endangered species",
      details:
        "This act safeguards India's rich wildlife heritage. Learn how to coexist with wildlife and report violations to protect endangered species.",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200"
    },
    {
      icon: TreePine,
      title: "Forest Rights Act",
      description: "Balancing conservation and community",
      details:
        "Understand how forest laws protect both ecosystems and communities. Support sustainable practices that benefit all living beings.",
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200"
    },
  ];

  return (
    <section id="learn" className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <div className="flex items-center justify-center gap-3 mb-4">
            <BookOpen className="w-8 h-8 text-primary" />
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Learn the Law
            </h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Knowledge is power. Understanding animal protection laws empowers you to be a voice for the voiceless and take effective action.
          </p>
        </div>

        {/* Mind Map Visualization */}
        <div className="relative max-w-5xl mx-auto mb-16">
          {/* Central Hub */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 hidden md:block">
            <div className="bg-primary text-primary-foreground rounded-full w-40 h-40 flex items-center justify-center text-center font-bold shadow-lg">
              <div>
                <Scale className="w-8 h-8 mx-auto mb-2" />
                <div className="text-sm">Animal Protection Laws</div>
              </div>
            </div>
          </div>

          {/* Connection Lines */}
          <div className="absolute inset-0 pointer-events-none hidden md:block">
            <svg className="w-full h-full">
              <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="7" 
                  refX="9" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="#1E8E5A" />
                </marker>
              </defs>
              {/* Connecting lines */}
              <line x1="25%" y1="30%" x2="45%" y2="45%" 
                stroke="#1E8E5A" strokeWidth="3" strokeDasharray="5,5" />
              <line x1="75%" y1="30%" x2="55%" y2="45%" 
                stroke="#1E8E5A" strokeWidth="3" strokeDasharray="5,5" />
              <line x1="50%" y1="70%" x2="50%" y2="55%" 
                stroke="#1E8E5A" strokeWidth="3" strokeDasharray="5,5" />
            </svg>
          </div>

          {/* Law Cards positioned around the center */}
          <div className="grid md:grid-cols-3 gap-8 relative z-20 pt-16 md:pt-0">
            {laws.map((law, index) => (
              <Card
                key={index}
                className={`hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in ${law.borderColor} border-2`}
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <CardHeader className={law.bgColor}>
                  <div className="flex items-center justify-center mb-4">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md">
                      <law.icon className={law.color} size={32} />
                    </div>
                  </div>
                  <CardTitle className="text-xl text-center text-foreground">
                    {law.title}
                  </CardTitle>
                  <p className="text-center text-sm font-medium text-muted-foreground">
                    {law.description}
                  </p>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {law.details}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* How Laws Connect */}
        <div className="max-w-4xl mx-auto mb-12">
          <h3 className="text-2xl font-bold text-center mb-8 text-foreground">
            How These Laws Work Together
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6 bg-gradient-to-r from-primary/10 to-blue-50">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Scale className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Comprehensive Protection</h4>
                  <p className="text-sm text-muted-foreground">
                    PCA Act covers domestic animals, Wildlife Act protects wild species, and Forest Act preserves their habitats.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-r from-blue-50 to-green-50">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Citizen Empowerment</h4>
                  <p className="text-sm text-muted-foreground">
                    All three laws give citizens the power to report violations and participate in conservation efforts.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-8">
          <h3 className="text-2xl font-bold mb-4 text-foreground">
            Want to Learn More?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Dive deeper into animal protection laws with our comprehensive guide. 
            Understand your rights, know the procedures, and become an effective advocate.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <Link to="/learn">
              Learn More
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default LearnLaw;
