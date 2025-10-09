import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";

const CitizensDraft = () => {
  return (
    <section id="draft" className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <div className="flex justify-center mb-6">
            <div className="bg-primary-foreground/10 rounded-full p-6">
              <FileText className="text-primary-foreground" size={48} />
            </div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Let's make cruelty punishable — not ignorable.
          </h2>
          
          <p className="text-xl text-primary-foreground/90 mb-8 leading-relaxed">
            The Prevention of Cruelty to Animals Act still fines as low as ₹50.
            Our Citizens' Draft proposes stronger penalties and kinder
            governance. Read, comment, and share.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-lg px-8 py-6 shadow-xl"
              onClick={() => window.open("https://docs.google.com/document/d/example", "_blank")}
            >
              View Draft →
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 text-lg px-8 py-6"
              onClick={() => window.open("https://twitter.com/intent/tweet?text=I%20support%20stronger%20animal%20protection%20laws%20%23CitizensDraft%20%40HimanshiGhar", "_blank")}
            >
              Share on Social Media
            </Button>
          </div>
          
          <p className="mt-8 text-sm text-primary-foreground/70">
            Join thousands of citizens demanding change. Your voice matters.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CitizensDraft;
