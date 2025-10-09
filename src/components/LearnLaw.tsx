import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Scale, TreePine, Shield } from "lucide-react";

const LearnLaw = () => {
  const laws = [
    {
      icon: Scale,
      title: "PCA Act, 1960",
      description: "Know your rights and duties.",
      details:
        "The Prevention of Cruelty to Animals Act protects all animals from unnecessary pain. You have the right to report cruelty and the duty to intervene when safe.",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      icon: Shield,
      title: "Wildlife Protection Act",
      description: "Protect our shared home.",
      details:
        "This act safeguards India's rich wildlife heritage. Learn how to coexist with wildlife and report violations to protect endangered species.",
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
    {
      icon: TreePine,
      title: "Forest Act",
      description: "Balance between people and nature.",
      details:
        "Understand how forest laws protect both ecosystems and communities. Support sustainable practices that benefit all living beings.",
      color: "text-secondary",
      bgColor: "bg-secondary/20",
    },
  ];

  return (
    <section id="learn" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Learn the Law
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Knowledge is power. Understanding animal protection laws empowers
            you to be a voice for the voiceless.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {laws.map((law, index) => (
            <Card
              key={index}
              className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in border-border"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <CardHeader>
                <div className={`${law.bgColor} w-16 h-16 rounded-full flex items-center justify-center mb-4`}>
                  <law.icon className={law.color} size={32} />
                </div>
                <CardTitle className="text-2xl text-foreground">
                  {law.title}
                </CardTitle>
                <p className="text-primary font-medium">{law.description}</p>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {law.details}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LearnLaw;
