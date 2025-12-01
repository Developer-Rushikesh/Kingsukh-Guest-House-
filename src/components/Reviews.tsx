import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

const reviews = [
  {
    id: 1,
    name: "Rahul Sharma",
    location: "Kolkata, West Bengal",
    rating: 5,
    date: "March 2024",
    comment: "An absolutely wonderful experience at Kingsukh Guest House. The serene environment, comfortable rooms, and exceptional hospitality made our stay unforgettable. The views of the hills and dams are breathtaking!",
  },
  {
    id: 2,
    name: "Priya Patel",
    location: "Delhi",
    rating: 5,
    date: "February 2024",
    comment: "The perfect getaway from city life. The staff was incredibly welcoming and attentive. The rooms were clean and cozy, and the food was delicious. Highly recommend this place for a peaceful retreat.",
  },
  {
    id: 3,
    name: "Amit Kumar",
    location: "Mumbai",
    rating: 5,
    date: "January 2024",
    comment: "Exceptional service and beautiful surroundings. The owner went above and beyond to make our stay comfortable. The garden area is perfect for morning walks, and the local sightseeing tips were very helpful.",
  },
];

const ReviewCard = ({ review }: { review: typeof reviews[0] }) => {
  return (
    <motion.div
      className="bg-card p-6 rounded-2xl shadow-luxury border border-border/50 hover:shadow-soft transition-all duration-300"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-bold text-foreground">{review.name}</h3>
          <p className="text-sm text-muted-foreground">{review.location}</p>
        </div>
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-5 h-5 ${
                i < review.rating
                  ? "text-yellow-500 fill-yellow-500"
                  : "text-muted-foreground"
              }`}
            />
          ))}
        </div>
      </div>
      
      <div className="flex items-start mb-4">
        <Quote className="w-5 h-5 text-primary mt-1 mr-2 flex-shrink-0" />
        <p className="text-muted-foreground italic">{review.comment}</p>
      </div>
      
      <p className="text-sm text-muted-foreground text-right">{review.date}</p>
    </motion.div>
  );
};

export const Reviews = () => {
  return (
    <section id="reviews" className="py-20 sm:py-28 bg-muted/30 reveal-section">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <span className="text-primary text-sm font-bold tracking-widest uppercase px-6 py-3 bg-primary/15 rounded-full inline-block mb-6 shadow-lg">
            Guest Reviews
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground mb-8">
            What Our Guests Say
          </h2>
          <p className="text-xl max-w-2xl mx-auto">
            Don't just take our word for it - hear from our satisfied guests who have experienced the magic of Kingsukh Guest House
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20 grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <motion.div
            className="text-center p-6 bg-gradient-warm rounded-2xl shadow-luxury"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <p className="text-5xl font-bold text-primary-foreground mb-2">4.9</p>
            <p className="text-primary-foreground/90 font-semibold text-lg">Average Rating</p>
          </motion.div>
          
          <motion.div
            className="text-center p-6 bg-gradient-warm rounded-2xl shadow-luxury"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <p className="text-5xl font-bold text-primary-foreground mb-2">150+</p>
            <p className="text-primary-foreground/90 font-semibold text-lg">Happy Guests</p>
          </motion.div>
          
          <motion.div
            className="text-center p-6 bg-gradient-warm rounded-2xl shadow-luxury"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <p className="text-5xl font-bold text-primary-foreground mb-2">5★</p>
            <p className="text-primary-foreground/90 font-semibold text-lg">Consistent Excellence</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};