import { motion } from "framer-motion";

export default function CTABanner() {
  return (
    <section className="py-20 bg-background relative overflow-hidden" data-testid="cta-banner">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20"></div>
      <div className="road-line"></div>
      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold mb-6"
          data-testid="cta-title"
        >
          Your Next Adventure <span className="text-primary">Starts Here</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
          data-testid="cta-subtitle"
        >
          Join thousands of satisfied customers who trust DriveEase for their car rental needs
        </motion.p>
        <motion.button 
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="gradient-btn px-10 py-4 rounded-xl text-primary-foreground font-bold text-xl transition-all"
          data-testid="cta-book-button"
        >
          Book Your Car Today
        </motion.button>
      </div>
    </section>
  );
}
