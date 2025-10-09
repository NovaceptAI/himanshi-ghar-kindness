import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Home, Share2 } from "lucide-react";

const GetInvolved = () => {
  const ways = [
    {
      icon: Users,
      title: "Volunteer",
      description:
        "Join our team on weekends for feeding drives, rescue operations, or awareness campaigns.",
      action: "Sign Up",
      link: "mailto:volunteer@himanshighar.org",
    },
    {
      icon: Home,
      title: "Foster",
      description:
        "Provide temporary care for rescued animals while they recover and await adoption.",
      action: "Become a Foster",
      link: "mailto:foster@himanshighar.org",
    },
    {
      icon: Share2,
      title: "Spread Awareness",
      description:
        "Share our posts, educate friends and family, and help create a more compassionate Delhi.",
      action: "Follow Us",
      link: "https://instagram.com/himanshi.rao11",
    },
  ];

  return (
    <section id="involved" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Get Involved
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Every action counts. Choose how you'd like to make a difference.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {ways.map((way, index) => (
            <Card
              key={index}
              className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in text-center border-border"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <div className="bg-primary/10 rounded-full p-6">
                    <way.icon className="text-primary" size={40} />
                  </div>
                </div>
                <CardTitle className="text-2xl">{way.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  {way.description}
                </p>
                <Button
                  className="w-full bg-primary text-primary-foreground hover:bg-accent"
                  onClick={() => window.open(way.link, "_blank")}
                >
                  {way.action}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GetInvolved;
