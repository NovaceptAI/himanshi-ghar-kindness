import { ArrowLeft, BookOpen, Scale, TreePine, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Learn = () => {
  const laws = [
    {
      id: "pca",
      title: "Prevention of Cruelty to Animals Act 1960",
      icon: Shield,
      color: "bg-green-100 text-green-800",
      description: "The foundational law that prohibits cruelty to animals and establishes animal welfare standards.",
      keyPoints: [
        "Defines animal cruelty and establishes penalties",
        "Protects both domestic and wild animals", 
        "Establishes Animal Welfare Board of India",
        "Covers transportation, housing, and treatment of animals",
        "Penalties: Fine up to ₹50 or imprisonment up to 3 months"
      ],
      sections: [
        { number: "11", description: "Treats animals cruelly" },
        { number: "12", description: "Experiments on animals" },
        { number: "15", description: "Abandoning animals" },
        { number: "28", description: "Killing or maiming animals" }
      ]
    },
    {
      id: "wildlife",
      title: "Wildlife Protection Act 1972",
      icon: TreePine,
      color: "bg-blue-100 text-blue-800",
      description: "Comprehensive legislation for wildlife conservation and protection of endangered species.",
      keyPoints: [
        "Categorizes species into different schedules",
        "Prohibits hunting of protected animals",
        "Regulates trade in wildlife products",
        "Establishes protected areas and national parks",
        "Severe penalties: Up to 7 years imprisonment and heavy fines"
      ],
      sections: [
        { number: "9", description: "Prohibition of hunting" },
        { number: "39", description: "Trade in wildlife" },
        { number: "51", description: "Penalties for offenses" },
        { number: "55", description: "Power to compound offenses" }
      ]
    },
    {
      id: "forest",
      title: "Forest Rights Act 2006",
      icon: TreePine,
      color: "bg-orange-100 text-orange-800", 
      description: "Recognizes forest rights and ensures sustainable forest management while protecting wildlife habitats.",
      keyPoints: [
        "Recognizes traditional forest dwellers' rights",
        "Balances conservation with community needs",
        "Protects critical wildlife habitats",
        "Community involvement in forest protection",
        "Sustainable use of forest resources"
      ],
      sections: [
        { number: "3", description: "Forest rights recognition" },
        { number: "4", description: "Community forest rights" },
        { number: "5", description: "Conservation responsibilities" },
        { number: "6", description: "Procedural requirements" }
      ]
    }
  ];

  const connections = [
    {
      from: "PCA Act 1960",
      to: "Wildlife Protection Act",
      relationship: "Complementary protection - PCA covers domestic animals while Wildlife Act covers wild species"
    },
    {
      from: "Wildlife Protection Act", 
      to: "Forest Rights Act",
      relationship: "Habitat protection - Forest Act ensures wildlife habitats are preserved"
    },
    {
      from: "PCA Act 1960",
      to: "Forest Rights Act", 
      relationship: "Community awareness - Both require community participation in animal welfare"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8 pt-24">
        {/* Header */}
        <div className="text-center mb-12">
          <Button asChild variant="outline" className="mb-6">
            <Link to="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Animal Protection Laws in India
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Understanding the legal framework that protects animals in India. 
            Know your rights and responsibilities as a citizen.
          </p>
        </div>

        {/* Mind Map Visualization */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-foreground">
            How Animal Laws Connect
          </h2>
          
          <div className="relative max-w-4xl mx-auto">
            {/* Central Hub */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="bg-primary text-primary-foreground rounded-full w-32 h-32 flex items-center justify-center text-center font-bold text-sm">
                Animal Protection Framework
              </div>
            </div>

            {/* Law Nodes */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              {laws.map((law, index) => {
                const Icon = law.icon;
                return (
                  <Card key={law.id} className="relative z-20 hover:shadow-lg transition-all">
                    <CardHeader className="text-center">
                      <div className={`w-16 h-16 rounded-full ${law.color} flex items-center justify-center mx-auto mb-4`}>
                        <Icon className="w-8 h-8" />
                      </div>
                      <CardTitle className="text-lg">{law.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground text-sm mb-4">
                        {law.description}
                      </p>
                      <div className="space-y-2">
                        {law.keyPoints.slice(0, 2).map((point, i) => (
                          <div key={i} className="text-xs bg-muted p-2 rounded">
                            {point}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Connection Lines - Visual representation */}
            <div className="absolute inset-0 pointer-events-none">
              <svg className="w-full h-full">
                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="7" 
                    refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="#1E8E5A" />
                  </marker>
                </defs>
                {/* Draw connecting lines between laws */}
                <line x1="50%" y1="20%" x2="50%" y2="40%" 
                  stroke="#1E8E5A" strokeWidth="2" markerEnd="url(#arrowhead)" />
                <line x1="30%" y1="60%" x2="45%" y2="50%" 
                  stroke="#1E8E5A" strokeWidth="2" markerEnd="url(#arrowhead)" />
                <line x1="70%" y1="60%" x2="55%" y2="50%" 
                  stroke="#1E8E5A" strokeWidth="2" markerEnd="url(#arrowhead)" />
              </svg>
            </div>
          </div>
        </div>

        {/* Detailed Law Sections */}
        <div className="space-y-12">
          {laws.map((law) => {
            const Icon = law.icon;
            return (
              <Card key={law.id} className="overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-lg ${law.color} flex items-center justify-center`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl">{law.title}</CardTitle>
                      <p className="text-muted-foreground">{law.description}</p>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="p-6">
                  <div className="grid md:grid-cols-2 gap-8">
                    {/* Key Points */}
                    <div>
                      <h4 className="font-semibold mb-4 flex items-center gap-2">
                        <BookOpen className="w-5 h-5" />
                        Key Provisions
                      </h4>
                      <ul className="space-y-3">
                        {law.keyPoints.map((point, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                            <span className="text-sm">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Important Sections */}
                    <div>
                      <h4 className="font-semibold mb-4 flex items-center gap-2">
                        <Scale className="w-5 h-5" />
                        Important Sections
                      </h4>
                      <div className="space-y-3">
                        {law.sections.map((section, index) => (
                          <div key={index} className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                            <Badge variant="outline" className="font-mono">
                              §{section.number}
                            </Badge>
                            <span className="text-sm">{section.description}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Law Connections */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-foreground">
            How These Laws Work Together
          </h2>
          
          <div className="space-y-6 max-w-4xl mx-auto">
            {connections.map((connection, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="outline" className="font-semibold">
                    {connection.from}
                  </Badge>
                  <div className="flex-1 mx-4 border-t-2 border-dashed border-primary/30 relative">
                    <div className="absolute right-0 top-0 transform -translate-y-1/2">
                      <div className="w-3 h-3 bg-primary rounded-full" />
                    </div>
                  </div>
                  <Badge variant="outline" className="font-semibold">
                    {connection.to}
                  </Badge>
                </div>
                <p className="text-muted-foreground text-center">
                  {connection.relationship}
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-8">
          <h3 className="text-2xl font-bold mb-4 text-foreground">
            Report Animal Cruelty
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Now that you understand the laws, you can help protect animals. 
            If you witness animal cruelty, report it immediately to local authorities or animal welfare organizations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <Link to="/medical-assistance">Get Medical Assistance</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/news">Read Latest Updates</Link>
            </Button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Learn;
