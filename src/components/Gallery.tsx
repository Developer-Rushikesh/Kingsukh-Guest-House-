import { useState } from "react";
import room1 from "@/assets/room1.jpg";
import room2 from "@/assets/room2.jpg";
import room3 from "@/assets/room3.jpg";
import home from "@/assets/home.jpg";
import slider1 from "@/assets/slider1.jpg";
import slider2 from "@/assets/slider2.jpg";
import slider3 from "@/assets/slider3.jpg";

const galleryImages = [
  { id: 1, src: home, alt: "Guest House Exterior", caption: "Main Building Exterior" },
  { id: 2, src: slider1, alt: "Hillside View", caption: "Scenic Hillside View" },
  { id: 3, src: room1, alt: "Deluxe Room", caption: "Deluxe Room Interior" },
  { id: 4, src: room2, alt: "Luxury Suite", caption: "Luxury Suite Interior" },
  { id: 5, src: slider2, alt: "Reception Area", caption: "Reception & Lobby" },
  { id: 6, src: slider3, alt: "Garden Pathway", caption: "Beautiful Garden Path" },
  { id: 7, src: room3, alt: "Standard Room", caption: "Standard Room Interior" },
  { id: 8, src: home, alt: "Property Overview", caption: "Property Overview" },
];

export const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-muted/30 reveal-section">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <span className="text-primary text-sm font-bold tracking-widest uppercase px-6 py-3 bg-primary/15 rounded-full inline-block mb-6 shadow-lg">
            Gallery
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground mb-8">
            Capture the Moments
          </h2>
          <p className="text-xl max-w-2xl mx-auto">
            Explore our beautiful property and the stunning surroundings
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className="group relative aspect-square rounded-2xl overflow-hidden shadow-soft hover:shadow-luxury transition-all duration-300 hover-lift cursor-pointer"
              onClick={() => setSelectedImage(index)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white font-bold text-lg">{image.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage !== null && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-fade-in"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-4 right-4 text-white text-4xl hover:text-accent transition-colors hover:scale-110 duration-300"
              onClick={() => setSelectedImage(null)}
            >
              ×
            </button>
            <div className="relative max-w-5xl w-full">
              <img
                src={galleryImages[selectedImage].src}
                alt={galleryImages[selectedImage].alt}
                className="max-w-full max-h-[90vh] object-contain rounded-lg mx-auto"
              />
              <p className="text-white text-center mt-4 text-xl font-semibold">
                {galleryImages[selectedImage].caption}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
