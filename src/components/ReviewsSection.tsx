import { useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Star } from "lucide-react";
import { REVIEWS } from "@/data/reviews";

export function ReviewsSection() {
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const next = carouselRef.current?.querySelector<HTMLButtonElement>("button[aria-label='Next slide']");
      next?.click();
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="avaliacoes" className="py-16">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Nossos clientes falam por nós
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Contamos com +1500 avaliações e somos 5 estrelas no Google!
          </p>
        </div>
        
        <Carousel ref={carouselRef} className="w-full max-w-4xl mx-auto relative">
          <CarouselContent>
            {REVIEWS.map((review, index) => (
              <CarouselItem key={index} className="basis-full sm:basis-1/2 lg:basis-1/3">
                <Card className="h-full mx-auto max-w-xs">
                  <CardContent className="p-6 flex flex-col h-full text-center">
                    {/* Foto e Nome no topo */}
                    <div className="flex flex-col items-center mb-6">
                      {review.photo ? (
                        <img 
                          src={review.photo} 
                          alt={`Foto de ${review.name}`}
                          className="size-16 rounded-full object-cover mb-3 border-2 border-primary/20 review-photo"
                        />
                      ) : (
                        <div className="size-16 bg-primary/10 rounded-full flex items-center justify-center mb-3">
                          <span className="font-bold text-primary text-xl">
                            {review.name.charAt(0)}
                          </span>
                        </div>
                      )}
                      <h3 className="font-semibold text-lg">{review.name}</h3>
                    </div>
                    
                    {/* Estrelas */}
                    <div className="flex justify-center mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="size-4 fill-accent text-accent" />
                      ))}
                    </div>
                    
                    {/* Comentário */}
                    <blockquote className="text-muted-foreground italic flex-grow text-sm leading-relaxed">
                      {review.text}
                    </blockquote>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          
          {/* Botões com espaçamento responsivo ajustado */}
          <CarouselPrevious className="!-left-2 sm:!-left-4 md:!-left-6 lg:!-left-8 carousel-button" />
          <CarouselNext className="!-right-2 sm:!-right-4 md:!-right-6 lg:!-right-8 carousel-button" />
        </Carousel>
      </div>
    </section>
  );
}