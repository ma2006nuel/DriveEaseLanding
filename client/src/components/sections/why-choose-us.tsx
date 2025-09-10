import { motion } from "framer-motion";
import { Car, Zap, DollarSign, Clock } from "lucide-react";
import BenefitCard from "@/components/ui/benefit-card";

export default function WhyChooseUs() {
  const benefits = [
    {
      icon: <Car className="w-8 h-8" />,
      title: "Wide Range of Cars",
      description: "From economy to luxury, find the perfect vehicle for any occasion",
      colorClass: "bg-primary/20 text-primary"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Instant Booking",
      description: "Book your car in minutes with our streamlined digital process",
      colorClass: "bg-accent/20 text-accent"
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: "Affordable Prices",
      description: "Competitive rates with no hidden fees or surprise charges",
      colorClass: "bg-orange/20 text-orange"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "24/7 Customer Support",
      description: "Round-the-clock assistance whenever you need help on the road",
      colorClass: "bg-primary/20 text-primary"
    }
  ];

  return (
    <section id="about" className="py-20 bg-background" data-testid="why-choose-us">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4"
            data-testid="benefits-title"
          >
            Why Choose <span className="text-accent">DriveEase</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
            data-testid="benefits-subtitle"
          >
            We make car rental simple, affordable, and reliable with unmatched customer service
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <BenefitCard
              key={benefit.title}
              {...benefit}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
