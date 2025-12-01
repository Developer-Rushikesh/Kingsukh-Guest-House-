import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";
import { useEffect, useState } from "react";
// Assuming these paths are correct
import Slider1 from "@/assets/slider1.jpg";
import Slider2 from "@/assets/slider2.jpg";
import Slider3 from "@/assets/slider3.jpg";

// Increased the delay to 5000ms (5 seconds) for better readability and impact
const SLIDE_DURATION = 5000;

// 1. Refined Text Content for maximum allure
const heroSlides = [
  {
    image: Slider1,
    title: "The Ultimate Mountain Escape Awaits", // More grand
    subtitle: "Your Luxurious Retreat", // Focus on luxury
    description: "Nestled in the breathtaking hills of Purulia, Kingsukh Guest House offers a sanctuary of peace, elegance, and natural splendour. Disconnect to reconnect." // More descriptive and enticing
  },
  {
    image: Slider2,
    title: "Indulge in Comfort and Sophistication", // Focus on high-end experience
    subtitle: "Exquisite Living Spaces", // Better phrase than 'Home Away From Home' for luxury
    description: "Our elegantly appointed rooms redefine comfort, blending modern amenities with stunning panoramic views—a perfect setting for relaxation and rejuvenation." // Emphasizing views and comfort
  },
  {
    image: Slider3,
    title: "Create Memories That Last a Lifetime", // Focus on the emotional benefit
    subtitle: "Discover Nature's Masterpiece", // Emphasizing natural beauty
    description: "Explore the scenic dams and vibrant landscapes of Purulia, right from your doorstep. Adventure and tranquility converge at Kingsukh Guest House." // Calls to action and location benefit
  }
];

export const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // 2. Adjusting Slider Speed
  useEffect(() => {
    // Slower transition for better reading and impact
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, SLIDE_DURATION); // Use the constant defined above

    return () => clearInterval(timer);
  }, []);

  // Tailwind class for content animations - ensure these are defined in your global CSS
  const contentAnimationClasses = "animate-fadeInUp";

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Images with Slider */}
      {heroSlides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1500 ease-in-out ${ // Slower, smoother transition
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url(${slide.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            // Optional: Add a subtle transform for a 'living' background effect
            transform: index === currentSlide ? 'scale(1.05)' : 'scale(1)', 
            transition: 'transform 6s ease-out, opacity 1.5s ease-in-out',
          }}
        >
          {/* Enhanced Overlay: A darker, more distinct gradient for better text contrast */}
          <div className="absolute inset-0 bg-black/40 backdrop-brightness-75" /> 
        </div>
      ))}

      {/* Content */}
      {/* Key: Reset the content opacity/animation on slide change to make the text 'pop' with the new slide */}
      <div 
        key={currentSlide} // Key change forces re-render/re-animation of content on every slide change
        className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <div className="max-w-5xl mx-auto space-y-7 content-animation"> 
          <p className={`text-accent text-lg sm:text-xl font-semibold tracking-wider uppercase ${contentAnimationClasses}`}>
            {heroSlides[currentSlide].subtitle}
          </p>
          <h1 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-primary-foreground leading-tight drop-shadow-md ${contentAnimationClasses} delay-200`}> 
            {heroSlides[currentSlide].title}
          </h1>
          <p className={`text-base sm:text-lg text-primary-foreground/90 max-w-3xl mx-auto ${contentAnimationClasses} delay-400`}>
            {heroSlides[currentSlide].description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button
              variant="default"
              className="text-lg px-8 py-6 shadow-xl shadow-accent/40 hover:scale-[1.03] transition-transform duration-300 font-bold"
              asChild
            >
              <a href="https://wa.link/at5ion" target="_blank" rel="noopener noreferrer">
                <Phone className="mr-2 h-5 w-5" />
                Reserve Your Stay
              </a>
            </Button>
            <Button
              variant="outline"
              className="text-lg px-8 py-6 bg-card/70 backdrop-blur-sm border-2 border-primary-foreground/50 text-primary-foreground hover:bg-card/90 hover:scale-[1.03] transition-all duration-300 font-semibold"
              asChild
            >
              <a href="#rooms">
                View Our Luxury Rooms
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-500 ${
              index === currentSlide ? "bg-accent-focus w-10 h-3" : "bg-primary-foreground/50" // Change color and size for a better indicator
            } hover:bg-accent-focus/80`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 animate-pulse z-20">
        <div className="w-8 h-12 border-2 border-primary-foreground/80 rounded-full flex items-start justify-center pt-2">
          <div className="w-1 h-4 bg-primary-foreground/80 rounded-full" />
        </div>
      </div>
    </section>
  );
};

// **Note:** You will need to define the custom Tailwind classes used here in your CSS, especially for the animations and custom sizes:
// - `.animate-fadeInUp`, `.delay-200`, `.delay-400`
// - `.text-accent`, `.text-accent-focus`
// - Custom `size="xl"` for the Button component