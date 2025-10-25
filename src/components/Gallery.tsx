import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Camera, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";

interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "rescued" | "caretakers" | "events";
  title: string;
  description: string;
}

// Mock gallery data - in a real app, these would be actual photos
const galleryImages: GalleryImage[] = [
  {
    id: "1",
    src: "/placeholder.svg",
    alt: "Rescued puppy recovering at shelter",
    category: "rescued",
    title: "Lucky's Recovery",
    description: "This beautiful puppy was found injured and is now healthy and playful"
  },
  {
    id: "2", 
    src: "/placeholder.svg",
    alt: "Volunteer caring for street cat",
    category: "caretakers",
    title: "Volunteer Love",
    description: "Our dedicated volunteers provide round-the-clock care"
  },
  {
    id: "3",
    src: "/placeholder.svg", 
    alt: "Group of rescued dogs playing",
    category: "rescued",
    title: "Happy Tails",
    description: "Rescued dogs enjoying their new life at our sanctuary"
  },
  {
    id: "4",
    src: "/placeholder.svg",
    alt: "Medical treatment being provided",
    category: "caretakers", 
    title: "Medical Care",
    description: "Professional veterinary care for every rescued animal"
  },
  {
    id: "5",
    src: "/placeholder.svg",
    alt: "Awareness event in Delhi",
    category: "events",
    title: "Community Outreach", 
    description: "Spreading awareness about animal rights in Delhi"
  },
  {
    id: "6",
    src: "/placeholder.svg",
    alt: "Adoption day event",
    category: "events",
    title: "Adoption Drive",
    description: "Successful adoption event connecting pets with families"
  },
  {
    id: "7",
    src: "/placeholder.svg",
    alt: "Rescued bird being released",
    category: "rescued", 
    title: "Freedom Flight",
    description: "A rescued bird ready to return to the wild"
  },
  {
    id: "8",
    src: "/placeholder.svg",
    alt: "Team of caretakers",
    category: "caretakers",
    title: "Our Heroes",
    description: "The amazing team behind every rescue story"
  },
  {
    id: "9",
    src: "/placeholder.svg",
    alt: "Rescued cow at sanctuary", 
    category: "rescued",
    title: "Gentle Giants",
    description: "Large animals also find safe haven with us"
  }
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [filter, setFilter] = useState<"all" | "rescued" | "caretakers" | "events">("all");

  const filteredImages = filter === "all" ? galleryImages : galleryImages.filter(img => img.category === filter);

  const openLightbox = (image: GalleryImage) => {
    setSelectedImage(image);
    setCurrentIndex(filteredImages.findIndex(img => img.id === image.id));
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    const nextIndex = (currentIndex + 1) % filteredImages.length;
    setCurrentIndex(nextIndex);
    setSelectedImage(filteredImages[nextIndex]);
  };

  const prevImage = () => {
    const prevIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    setCurrentIndex(prevIndex);
    setSelectedImage(filteredImages[prevIndex]);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "rescued": return "🐕";
      case "caretakers": return "👨‍⚕️";
      case "events": return "🎉";
      default: return "📸";
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "rescued": return "bg-green-100 text-green-800";
      case "caretakers": return "bg-blue-100 text-blue-800";
      case "events": return "bg-purple-100 text-purple-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Camera className="w-8 h-8 text-primary" />
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Happy Faces
            </h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Every rescued animal has a story. See the joy, love, and hope in the faces of those we've helped and the heroes who make it possible.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center mb-12">
          <div className="bg-card rounded-lg p-1 shadow-sm flex flex-wrap gap-1">
            {[
              { key: "all", label: "All Photos", icon: "📸" },
              { key: "rescued", label: "Rescued Animals", icon: "🐕" },
              { key: "caretakers", label: "Our Heroes", icon: "👨‍⚕️" },
              { key: "events", label: "Events", icon: "🎉" }
            ].map((category) => (
              <Button
                key={category.key}
                onClick={() => setFilter(category.key as any)}
                variant={filter === category.key ? "default" : "ghost"}
                className="text-sm"
              >
                <span className="mr-2">{category.icon}</span>
                {category.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              className="group relative aspect-square cursor-pointer overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
              onClick={() => openLightbox(image)}
            >
              {/* Image */}
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`px-2 py-1 rounded-full text-xs ${getCategoryColor(image.category)}`}>
                      {getCategoryIcon(image.category)} {image.category}
                    </span>
                    <Heart className="w-5 h-5" />
                  </div>
                  <h4 className="font-semibold text-sm mb-1">{image.title}</h4>
                  <p className="text-xs opacity-90 line-clamp-2">{image.description}</p>
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                  <Camera className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Gallery Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
          <div className="text-center p-4 bg-card rounded-lg">
            <div className="text-2xl font-bold text-primary mb-1">100+</div>
            <div className="text-sm text-muted-foreground">Photos Taken</div>
          </div>
          <div className="text-center p-4 bg-card rounded-lg">
            <div className="text-2xl font-bold text-primary mb-1">20</div>
            <div className="text-sm text-muted-foreground">Happy Stories</div>
          </div>
          <div className="text-center p-4 bg-card rounded-lg">
            <div className="text-2xl font-bold text-primary mb-1">3</div>
            <div className="text-sm text-muted-foreground">Volunteers</div>
          </div>
          <div className="text-center p-4 bg-card rounded-lg">
            <div className="text-2xl font-bold text-primary mb-1">15</div>
            <div className="text-sm text-muted-foreground">Events</div>
          </div>
        </div>

        {/* Lightbox Modal */}
        <Dialog open={!!selectedImage} onOpenChange={closeLightbox}>
          <DialogContent className="max-w-4xl w-full h-[80vh] p-0 bg-black/90 border-none">
            {selectedImage && (
              <div className="relative w-full h-full flex items-center justify-center">
                {/* Close Button */}
                <Button
                  onClick={closeLightbox}
                  variant="ghost"
                  size="icon"
                  className="absolute top-4 right-4 z-50 text-white hover:bg-white/20"
                >
                  <X className="w-6 h-6" />
                </Button>

                {/* Navigation Buttons */}
                <Button
                  onClick={prevImage}
                  variant="ghost"
                  size="icon"
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-50 text-white hover:bg-white/20"
                >
                  <ChevronLeft className="w-8 h-8" />
                </Button>

                <Button
                  onClick={nextImage}
                  variant="ghost"
                  size="icon"
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-50 text-white hover:bg-white/20"
                >
                  <ChevronRight className="w-8 h-8" />
                </Button>

                {/* Image */}
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="max-w-full max-h-full object-contain"
                />

                {/* Image Info */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-3 py-1 rounded-full text-sm ${getCategoryColor(selectedImage.category)}`}>
                        {getCategoryIcon(selectedImage.category)} {selectedImage.category}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{selectedImage.title}</h3>
                    <p className="text-lg opacity-90">{selectedImage.description}</p>
                    <div className="mt-4 text-sm opacity-70">
                      {currentIndex + 1} of {filteredImages.length}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default Gallery;
