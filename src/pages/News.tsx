import { useState, useEffect } from "react";
import { ArrowLeft, Calendar, Tag, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  content: string;
  date: string;
  image: string;
  tag: "Good" | "Bad" | "Legal";
  source: string;
  url?: string;
}

// Mock news data - in a real app, this would come from NewsAPI
const mockNewsData: NewsItem[] = [
  {
    id: "1",
    title: "Delhi Animal Shelter Saves 50 Street Dogs in Massive Rescue Operation",
    summary: "A coordinated effort by animal welfare organizations and local authorities successfully rescued 50 street dogs from dangerous conditions.",
    content: "In a remarkable display of compassion and organization, Delhi's animal welfare community came together to rescue 50 street dogs who were living in hazardous conditions near a construction site. The rescue operation, led by local shelters with support from veterinarians and volunteers, ensured all animals received immediate medical attention and proper shelter. This operation highlights the growing awareness and active participation of citizens in animal welfare. The rescued dogs are now being cared for at various shelters across the city, with many already finding loving forever homes through adoption drives.",
    date: "2024-10-20",
    image: "/placeholder.svg",
    tag: "Good",
    source: "Delhi Animal Welfare Board"
  },
  {
    id: "2", 
    title: "New Wildlife Protection Amendment Strengthens Animal Rights in India",
    summary: "Parliament passes crucial amendments to the Wildlife Protection Act, enhancing penalties for animal cruelty and expanding protection coverage.",
    content: "The Indian Parliament has passed significant amendments to the Wildlife Protection Act, marking a historic moment for animal rights in the country. The new amendments include stricter penalties for wildlife trafficking, expanded protection for endangered species, and enhanced powers for forest officials. Legal experts believe these changes will create a stronger framework for prosecuting animal cruelty cases. The amendments also establish special courts for wildlife crimes and mandate community participation in conservation efforts.",
    date: "2024-10-18",
    image: "/placeholder.svg",
    tag: "Legal",
    source: "Legal Affairs Ministry"
  },
  {
    id: "3",
    title: "Rising Cases of Animal Abuse Reported in Delhi NCR",
    summary: "Animal welfare organizations report a concerning 30% increase in cruelty cases over the past six months.",
    content: "Animal welfare organizations across Delhi NCR have reported a troubling 30% increase in animal cruelty cases over the past six months. The cases range from abandonment and neglect to active abuse and violence against both stray and pet animals. Organizations are calling for stricter enforcement of existing animal protection laws and increased public awareness campaigns. Many cases go unreported due to lack of awareness about proper reporting channels. Activists are urging citizens to become more vigilant and report suspected cases of animal abuse immediately.",
    date: "2024-10-15",
    image: "/placeholder.svg", 
    tag: "Bad",
    source: "Animal Rights Coalition"
  },
  {
    id: "4",
    title: "Veterinary College Launches Free Medical Camp for Street Animals",
    summary: "A week-long free medical camp provides essential healthcare services to over 200 street animals across Delhi.",
    content: "The Delhi Veterinary College, in partnership with local animal welfare organizations, launched a comprehensive week-long medical camp providing free healthcare services to street animals. The initiative has already treated over 200 animals, including vaccinations, sterilization procedures, and treatment for injuries and diseases. Senior veterinary students and faculty members are volunteering their time to ensure proper medical care reaches animals who would otherwise have no access to healthcare. The camp also focuses on educating local communities about responsible pet ownership and the importance of animal welfare.",
    date: "2024-10-12",
    image: "/placeholder.svg",
    tag: "Good", 
    source: "Delhi Veterinary College"
  },
  {
    id: "5",
    title: "Supreme Court Issues Guidelines for Animal Welfare Implementation",
    summary: "Landmark ruling provides clear implementation guidelines for animal protection laws across all states.",
    content: "The Supreme Court of India has issued comprehensive guidelines for the implementation of animal welfare laws across all states and union territories. The ruling comes in response to inconsistent application of animal protection laws and aims to standardize enforcement mechanisms. The guidelines mandate the establishment of animal welfare boards at district levels, regular training for law enforcement officials, and the creation of dedicated helplines for reporting animal cruelty. The court has also directed states to allocate specific budgets for animal welfare programs and establish monitoring committees to track progress.",
    date: "2024-10-10",
    image: "/placeholder.svg",
    tag: "Legal",
    source: "Supreme Court of India"
  }
];

const News = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [filter, setFilter] = useState<"All" | "Good" | "Bad" | "Legal">("All");

  useEffect(() => {
    // In a real app, this would fetch from NewsAPI
    setNews(mockNewsData);
  }, []);

  const filteredNews = filter === "All" ? news : news.filter(item => item.tag === filter);

  const getTagColor = (tag: string) => {
    switch (tag) {
      case "Good": return "bg-green-100 text-green-800 border-green-200";
      case "Bad": return "bg-red-100 text-red-800 border-red-200";
      case "Legal": return "bg-blue-100 text-blue-800 border-blue-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  if (selectedNews) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8 pt-24">
          <Button
            onClick={() => setSelectedNews(null)}
            variant="outline"
            className="mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to News
          </Button>
          
          <article className="max-w-4xl mx-auto">
            <div className="mb-6">
              <Badge className={getTagColor(selectedNews.tag)}>
                {selectedNews.tag}
              </Badge>
            </div>
            
            <h1 className="text-4xl font-bold mb-4 text-foreground">
              {selectedNews.title}
            </h1>
            
            <div className="flex items-center gap-4 text-muted-foreground mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {new Date(selectedNews.date).toLocaleDateString()}
              </div>
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4" />
                {selectedNews.source}
              </div>
            </div>
            
            <img
              src={selectedNews.image}
              alt={selectedNews.title}
              className="w-full h-96 object-cover rounded-lg mb-6"
            />
            
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-muted-foreground mb-6">
                {selectedNews.summary}
              </p>
              <p className="text-foreground leading-relaxed">
                {selectedNews.content}
              </p>
            </div>
            
            {selectedNews.url && (
              <div className="mt-8 p-4 bg-muted rounded-lg">
                <Button asChild variant="outline">
                  <a href={selectedNews.url} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Read Original Source
                  </a>
                </Button>
              </div>
            )}
          </article>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8 pt-24">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Animal Welfare News
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Stay updated with the latest news about animal welfare, legal developments, and rescue stories from across India.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-card rounded-lg p-1 shadow-sm">
            {["All", "Good", "Bad", "Legal"].map((tab) => (
              <Button
                key={tab}
                onClick={() => setFilter(tab as any)}
                variant={filter === tab ? "default" : "ghost"}
                className="mx-1"
              >
                {tab}
              </Button>
            ))}
          </div>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredNews.map((item) => (
            <Card
              key={item.id}
              className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              onClick={() => setSelectedNews(item)}
            >
              <CardHeader className="p-0">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
              </CardHeader>
              <CardContent className="p-6">
                <div className="mb-3">
                  <Badge className={getTagColor(item.tag)}>
                    {item.tag}
                  </Badge>
                </div>
                <CardTitle className="text-lg mb-2 line-clamp-2">
                  {item.title}
                </CardTitle>
                <p className="text-muted-foreground mb-4 line-clamp-3">
                  {item.summary}
                </p>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {new Date(item.date).toLocaleDateString()}
                  </div>
                  <span>{item.source}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Back to Home */}
        <div className="text-center">
          <Button asChild variant="outline" size="lg">
            <Link to="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default News;
