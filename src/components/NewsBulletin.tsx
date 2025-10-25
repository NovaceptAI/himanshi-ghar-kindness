import { useState } from "react";
import { Calendar, ArrowRight, Newspaper } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  date: string;
  image: string;
  tag: "Good" | "Bad" | "Legal";
  source: string;
}

// Featured news items for the home page
const featuredNews: NewsItem[] = [
  {
    id: "1",
    title: "Delhi Animal Shelter Saves 50 Street Dogs in Massive Rescue Operation",
    summary: "A coordinated effort by animal welfare organizations and local authorities successfully rescued 50 street dogs from dangerous conditions.",
    date: "2024-10-20",
    image: "/placeholder.svg",
    tag: "Good",
    source: "Delhi Animal Welfare Board"
  },
  {
    id: "2", 
    title: "New Wildlife Protection Amendment Strengthens Animal Rights in India",
    summary: "Parliament passes crucial amendments to the Wildlife Protection Act, enhancing penalties for animal cruelty and expanding protection coverage.",
    date: "2024-10-18",
    image: "/placeholder.svg",
    tag: "Legal",
    source: "Legal Affairs Ministry"
  },
  {
    id: "3",
    title: "Rising Cases of Animal Abuse Reported in Delhi NCR",
    summary: "Animal welfare organizations report a concerning 30% increase in cruelty cases over the past six months.",
    date: "2024-10-15",
    image: "/placeholder.svg", 
    tag: "Bad",
    source: "Animal Rights Coalition"
  },
  {
    id: "4",
    title: "Veterinary College Launches Free Medical Camp for Street Animals",
    summary: "A week-long free medical camp provides essential healthcare services to over 200 street animals across Delhi.",
    date: "2024-10-12",
    image: "/placeholder.svg",
    tag: "Good", 
    source: "Delhi Veterinary College"
  }
];

const NewsBulletin = () => {
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  const getTagColor = (tag: string) => {
    switch (tag) {
      case "Good": return "bg-green-100 text-green-800 border-green-200";
      case "Bad": return "bg-red-100 text-red-800 border-red-200";
      case "Legal": return "bg-blue-100 text-blue-800 border-blue-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Newspaper className="w-8 h-8 text-primary" />
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              News Bulletin
            </h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay informed with the latest developments in animal welfare across India. 
            From rescue success stories to legal updates and challenges we face.
          </p>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {featuredNews.map((item, index) => (
            <Card
              key={item.id}
              className={`cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden ${
                index === 0 ? 'md:col-span-2' : ''
              }`}
              onClick={() => setSelectedNews(item)}
            >
              <div className={`relative ${index === 0 ? 'md:flex' : ''}`}>
                {/* Image */}
                <div className={`${index === 0 ? 'md:w-1/2' : 'w-full'} relative`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`w-full object-cover ${index === 0 ? 'h-64 md:h-full' : 'h-48'}`}
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className={getTagColor(item.tag)}>
                      {item.tag}
                    </Badge>
                  </div>
                </div>

                {/* Content */}
                <div className={`p-6 ${index === 0 ? 'md:w-1/2 md:flex md:flex-col md:justify-center' : ''}`}>
                  <CardTitle className={`mb-3 line-clamp-2 ${index === 0 ? 'text-2xl md:text-3xl' : 'text-lg'}`}>
                    {item.title}
                  </CardTitle>
                  
                  <p className={`text-muted-foreground mb-4 line-clamp-3 ${index === 0 ? 'text-lg' : ''}`}>
                    {item.summary}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {new Date(item.date).toLocaleDateString()}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {item.source}
                    </span>
                  </div>

                  {index === 0 && (
                    <Button className="mt-4 w-fit" variant="outline">
                      Read Full Story
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* View All News Button */}
        <div className="text-center">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <Link to="/news">
              View All News
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>

        {/* News Categories */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="text-center p-6 bg-green-50 border-green-200 hover:shadow-lg transition-all">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="w-8 h-8 bg-green-500 rounded-full"></div>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-green-800">Good News</h3>
            <p className="text-green-700">Rescue stories, adoptions, and positive developments in animal welfare</p>
          </Card>

          <Card className="text-center p-6 bg-blue-50 border-blue-200 hover:shadow-lg transition-all">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="w-8 h-8 bg-blue-500 rounded-full"></div>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-blue-800">Legal Updates</h3>
            <p className="text-blue-700">New laws, court decisions, and policy changes affecting animal rights</p>
          </Card>

          <Card className="text-center p-6 bg-red-50 border-red-200 hover:shadow-lg transition-all">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="w-8 h-8 bg-red-500 rounded-full"></div>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-red-800">Challenges</h3>
            <p className="text-red-700">Issues that need attention and cases where your help is needed</p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default NewsBulletin;
