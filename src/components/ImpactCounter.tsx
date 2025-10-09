import { useEffect, useState } from "react";
import { Heart, Home, Users, Utensils } from "lucide-react";

interface CounterProps {
  end: number;
  duration?: number;
}

const Counter = ({ end, duration = 2000 }: CounterProps) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <span>{count.toLocaleString()}</span>;
};

const ImpactCounter = () => {
  const stats = [
    {
      icon: Heart,
      number: 2847,
      label: "Animals Rescued",
      color: "text-primary",
    },
    {
      icon: Home,
      number: 1523,
      label: "Adoptions",
      color: "text-accent",
    },
    {
      icon: Utensils,
      number: 45,
      label: "Feeding Points",
      color: "text-secondary",
    },
    {
      icon: Users,
      number: 892,
      label: "Volunteers",
      color: "text-primary",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex justify-center mb-4">
                <div className={`${stat.color} bg-muted rounded-full p-4`}>
                  <stat.icon size={32} />
                </div>
              </div>
              <div className="text-4xl md:text-5xl font-bold text-foreground mb-2">
                <Counter end={stat.number} />
                {stat.number >= 1000 ? "+" : ""}
              </div>
              <div className="text-muted-foreground font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactCounter;
