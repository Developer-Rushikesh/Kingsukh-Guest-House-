import { ShieldCheck, Clock3, UtensilsCrossed, MapPinned, ConciergeBell, Car, HeartHandshake, BookOpen } from "lucide-react";

const services = [
  {
    icon: ShieldCheck,
    title: "High Class Security",
    description: "Your safety is our priority with 24/7 security systems",
  },
  {
    icon: Clock3,
    title: "24 Hours Room Service",
    description: "Round-the-clock service for your comfort and convenience",
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurant",
    description: "Delicious local and international cuisine",
  },
  {
    icon: MapPinned,
    title: "Tourist Guide Support",
    description: "Expert guidance to explore nearby attractions",
  },
  {
    icon: ConciergeBell,
    title: "Concierge Assistance",
    description: "Personalized assistance for all your needs",
  },
  {
    icon: Car,
    title: "Airport Transfers",
    description: "Convenient transportation to and from the airport",
  },
  {
    icon: HeartHandshake,
    title: "Wellness & Recreation",
    description: "Relaxation and recreational activities for your well-being",
  },
  {
    icon: BookOpen,
    title: "Flexible Booking Options",
    description: "Easy and flexible booking arrangements",
  },
];

const stats = [
  { number: "100+", label: "Bookings Completed" },
  { number: "150+", label: "Happy Customers" },
];

export const Services = () => {
  return (
    <section id="services" className="py-20 sm:py-28 reveal-section">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <span className="text-primary text-sm font-bold tracking-widest uppercase px-6 py-3 bg-primary/15 rounded-full inline-block mb-6 shadow-lg">
            Services
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground mb-8">
            Strive Only For The Best
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="text-center space-y-4 p-6 rounded-2xl hover:bg-card hover:shadow-soft transition-all duration-300 hover-lift group"
              >
                <div className="w-16 h-16 mx-auto bg-gradient-warm rounded-2xl flex items-center justify-center shadow-luxury group-hover:scale-110 transition-transform duration-300">
                  <Icon className="h-8 w-8 text-primary-foreground" strokeWidth={2.5} />
                </div>
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            );
          })}
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-gradient-warm p-8 rounded-2xl text-center shadow-luxury transform hover:scale-105 transition-transform duration-300"
            >
              <p className="text-5xl font-bold text-primary-foreground mb-2">{stat.number}</p>
              <p className="text-primary-foreground/90 font-semibold text-lg">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
