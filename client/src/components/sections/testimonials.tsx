import { motion } from "framer-motion";
import TestimonialCard from "@/components/ui/testimonial-card";

export default function Testimonials() {
  const testimonials = [
    {
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      name: "Sarah Johnson",
      role: "Business Executive",
      testimonial: "DriveEase made my business trip incredibly smooth. The booking process was seamless, and the BMW was perfect for client meetings."
    },
    {
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      name: "Michael Chen",
      role: "Family Traveler",
      testimonial: "The SUV was perfect for our family vacation. Spacious, clean, and reliable. The kids loved the road trip!"
    },
    {
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      name: "Emma Davis",
      role: "College Student",
      testimonial: "As a student, I appreciated the affordable rates. The compact car was fuel-efficient and perfect for weekend trips."
    },
    {
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
      name: "David Wilson",
      role: "Entrepreneur",
      testimonial: "Outstanding service and premium vehicles. The Tesla Model 3 was a joy to drive, and the customer support was exceptional."
    }
  ];

  // Duplicate testimonials for seamless scrolling
  const allTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="py-20 bg-background overflow-hidden" data-testid="testimonials">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4"
            data-testid="testimonials-title"
          >
            What Our <span className="text-accent">Customers Say</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
            data-testid="testimonials-subtitle"
          >
            Real experiences from satisfied customers who trust DriveEase
          </motion.p>
        </div>

        <div className="relative">
          <div className="flex space-x-6 animate-scroll" data-testid="testimonials-carousel">
            {allTestimonials.map((testimonial, index) => (
              <TestimonialCard
                key={`${testimonial.name}-${index}`}
                {...testimonial}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
