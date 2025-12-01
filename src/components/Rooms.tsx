import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import room1 from "@/assets/room1.jpg";
import room2 from "@/assets/room2.jpg";
import room3 from "@/assets/room3.jpg";
import home from "@/assets/home.jpg";
import slider1 from "@/assets/slider1.jpg";
import slider2 from "@/assets/slider2.jpg";

const rooms = [
  {
    id: 1,
    name: "Cozy Haven Room",
    description: "Escape to comfort in our Cozy Haven Room, a snug retreat designed for intimate relaxation.",
    price: "1000",
    images: [room1, room2],
    features: ["2 Guests", "Free WiFi", "Complimentary Breakfast"],
  },
  {
    id: 2,
    name: "Spacious Serenity Suite",
    description: "Indulge in luxury and ample space in our Spacious Serenity Suite, where tranquility meets roomy elegance.",
    price: "1500",
    images: [room3, room1],
    features: ["4 Guests", "Free WiFi", "Complimentary Breakfast", "Mountain View"],
  },
];

export const Rooms = () => {
  return (
    <section id="rooms" className="py-20 sm:py-28 bg-muted/30 reveal-section">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <span className="text-primary text-sm font-bold tracking-widest uppercase px-6 py-3 bg-primary/15 rounded-full inline-block mb-6 shadow-lg">
            Our Living Rooms
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground mb-8">
            The Most Memorable Rest Time Starts Here
          </h2>
          <p className="text-xl max-w-2xl mx-auto">
            Choose from our carefully designed rooms, each offering unique comfort and stunning views
          </p>
        </div>

        {/* Rooms Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {rooms.map((room, index) => (
            <Card
              key={room.id}
              className="overflow-hidden hover-lift shadow-soft hover:shadow-luxury transition-all duration-300 border-border/50"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Carousel
                  opts={{ loop: true }}
                  plugins={[
                    Autoplay({
                      delay: 2000,
                    }),
                  ]}
                  className="w-full h-full"
                >
                  <CarouselContent>
                    {room.images.map((image, imgIndex) => (
                      <CarouselItem key={imgIndex}>
                        <img
                          src={image}
                          alt={`${room.name} - View ${imgIndex + 1}`}
                          className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                        />
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="left-2" />
                  <CarouselNext className="right-2" />
                </Carousel>
                <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-4 py-2 rounded-full font-bold shadow-lg animate-pulse">
                  ₹{room.price}/night
                </div>
              </div>
              <div className="p-6 sm:p-8 space-y-4">
                <h3 className="text-2xl font-bold text-foreground hover:text-primary transition-colors duration-300">
                  {room.name}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{room.description}</p>
                
                <div className="flex flex-wrap gap-3 py-2">
                  {room.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="text-sm bg-secondary text-secondary-foreground px-3 py-1 rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300 cursor-default"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <Button variant="default" className="w-full hover:scale-105 transition-transform duration-300" size="lg" asChild>
                  <a href="https://wa.link/at5ion" target="_blank" rel="noopener noreferrer">
                    <Phone className="mr-2 h-4 w-4" />
                    Book Now
                  </a>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
