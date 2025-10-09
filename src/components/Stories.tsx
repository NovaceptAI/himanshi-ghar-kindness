import { Card, CardContent } from "@/components/ui/card";
import story1 from "@/assets/story-1.jpg";
import story2 from "@/assets/story-2.jpg";
import story3 from "@/assets/story-3.jpg";

const Stories = () => {
  const stories = [
    {
      image: story1,
      title: "Bruno's Second Chance",
      description:
        "Found injured on the streets, Bruno now runs freely in his forever home.",
      alt: "Happy rescued dog Bruno",
    },
    {
      image: story2,
      title: "Whiskers' Journey",
      description:
        "From scared kitten to confident cat, Whiskers found love and warmth.",
      alt: "Rescued cat Whiskers playing",
    },
    {
      image: story3,
      title: "Community Feeding",
      description:
        "Our volunteers ensure no animal in Delhi sleeps hungry tonight.",
      alt: "Volunteer feeding street animals",
    },
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Stories of Hope
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Every rescue is a new beginning. Every adoption is a promise kept.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in border-none"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={story.image}
                  alt={story.alt}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-semibold text-foreground mb-3">
                  {story.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {story.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stories;
