import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CarouselSlide {
  src: string;
  alt: string;
}

const slides: CarouselSlide[] = [
  {
    src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
    alt: "Cerimônia de formatura universitária"
  },
  {
    src: "https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
    alt: "Campus universitário moderno com estudantes"
  },
  {
    src: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=600",
    alt: "Estudantes estudando em biblioteca moderna"
  }
];

export default function Carousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const previousSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="carousel-container max-w-4xl mx-auto mb-12 rounded-xl overflow-hidden shadow-lg relative">
      <div 
        className="flex carousel-slide" 
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        data-testid="carousel-slides"
      >
        {slides.map((slide, index) => (
          <div key={index} className="w-full flex-shrink-0">
            <img 
              src={slide.src} 
              alt={slide.alt} 
              className="w-full h-96 object-cover"
              data-testid={`carousel-image-${index}`}
            />
          </div>
        ))}
      </div>
      
      {/* Carousel Controls */}
      <div className="absolute inset-0 flex items-center justify-between p-4">
        <Button
          variant="secondary"
          size="icon"
          onClick={previousSlide}
          className="bg-black/50 hover:bg-black/70 text-white border-0"
          data-testid="button-carousel-previous"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button
          variant="secondary"
          size="icon"
          onClick={nextSlide}
          className="bg-black/50 hover:bg-black/70 text-white border-0"
          data-testid="button-carousel-next"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Carousel Indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentSlide ? "bg-white" : "bg-white/50"
            }`}
            data-testid={`carousel-indicator-${index}`}
          />
        ))}
      </div>
    </div>
  );
}
