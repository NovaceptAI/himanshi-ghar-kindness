import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Ambulance, Utensils, Stethoscope, Scale, Megaphone } from "lucide-react";

const OurWork = () => {
  const work = [
    {
      icon: Ambulance,
      title: "Rescue",
      description:
        "24/7 emergency response for injured, abandoned, and abused animals across Delhi.",
    },
    {
      icon: Utensils,
      title: "Feeding",
      description:
        "Daily meals at 45+ feeding points ensuring no animal goes hungry.",
    },
    {
      icon: Stethoscope,
      title: "Medical Aid",
      description:
        "Veterinary care, surgeries, vaccinations, and ongoing treatment for all rescues.",
    },
    {
      icon: Scale,
      title: "Legal Support",
      description:
        "Reporting cruelty cases, filing FIRs, and ensuring justice for voiceless victims.",
    },
    {
      icon: Megaphone,
      title: "Awareness",
      description:
        "Educational campaigns, school programs, and community outreach for compassionate living.",
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Work
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From rescue to rehabilitation, we're there every step of the way.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {work.map((item, index) => (
            <Card
              key={index}
              className="hover:shadow-lg transition-all duration-300 animate-fade-in border-border"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 rounded-full p-3">
                    <item.icon className="text-primary" size={28} />
                  </div>
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurWork;
