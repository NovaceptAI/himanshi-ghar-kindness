import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Home, Share2, Heart } from "lucide-react";

const GetInvolved = () => {
  const ways = [
    {
      icon: Users,
      title: "Volunteer",
      description:
        "Join our team on weekends for feeding drives, rescue operations, or awareness campaigns. Make a direct impact on animal lives.",
      action: "Sign Up to Volunteer",
      link: "mailto:volunteer@himanshighar.org",
      color: "bg-blue-50 border-blue-200"
    },
    {
      icon: Heart,
      title: "Donate",
      description:
        "Support our rescue operations, medical treatments, and feeding programs. Every rupee goes directly to saving lives.",
      action: "Donate Now",
      link: "#donate",
      color: "bg-green-50 border-green-200"
    },
    {
      icon: Home,
      title: "Foster",
      description:
        "Provide temporary care for rescued animals while they recover and await adoption. Give them love during healing.",
      action: "Become a Foster Parent",
      link: "mailto:foster@himanshighar.org",
      color: "bg-purple-50 border-purple-200"
    },
    {
      icon: Share2,
      title: "Spread Awareness",
      description:
        "Share our stories, educate friends and family, and help create a more compassionate Delhi through social media.",
      action: "Follow & Share",
      link: "https://instagram.com/himanshi.rao11",
      color: "bg-orange-50 border-orange-200"
    },
  ];

  const handleAction = (link: string) => {
    if (link.startsWith('#')) {
      const element = document.getElementById(link.substring(1));
      element?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.open(link, "_blank");
    }
  };

  return (
    <section id="involved" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Get Involved
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Every action counts, every voice matters. Choose how you'd like to make a difference in the lives of Delhi's animals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto mb-16">
          {ways.map((way, index) => (
            <Card
              key={index}
              className={`hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in text-center border-2 ${way.color}`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <div className="bg-white rounded-full p-6 shadow-md">
                    <way.icon className="text-primary" size={40} />
                  </div>
                </div>
                <CardTitle className="text-xl">{way.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {way.description}
                </p>
                <Button
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  onClick={() => handleAction(way.link)}
                >
                  {way.action}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Why Get Involved */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-8 text-foreground">
            Why Your Help Matters
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="text-center p-6">
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <h4 className="font-semibold mb-2">Emergency Response</h4>
              <p className="text-sm text-muted-foreground">
                We never turn away from an animal in need, day or night
              </p>
            </Card>

            <Card className="text-center p-6">
              <div className="text-3xl font-bold text-primary mb-2">₹500</div>
              <h4 className="font-semibold mb-2">Feeds 5 Animals</h4>
              <p className="text-sm text-muted-foreground">
                For a week, providing nutritious meals and supplements
              </p>
            </Card>

            <Card className="text-center p-6">
              <div className="text-3xl font-bold text-primary mb-2">100%</div>
              <h4 className="font-semibold mb-2">Transparent Impact</h4>
              <p className="text-sm text-muted-foreground">
                Every donation directly funds animal care and rescue operations
              </p>
            </Card>
          </div>
        </div>

        {/* Volunteer Stories */}
        <div className="mt-16 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-center mb-6 text-foreground">
            Join Our Community of Heroes
          </h3>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">Active Volunteers</h4>
              <p className="text-muted-foreground text-sm">
                "Being part of Himanshi Ghar changed my life. Every weekend, I help with rescues and see the immediate impact of our work." - Priya, Volunteer since 2023
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Home className="w-8 h-8 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">Foster Families</h4>
              <p className="text-muted-foreground text-sm">
                "Fostering Luna while she recovered was incredible. Watching her heal and find her forever home made every sleepless night worth it." - Rahul, Foster Parent
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetInvolved;
