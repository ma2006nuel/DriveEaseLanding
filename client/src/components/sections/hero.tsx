import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero-bg min-h-screen flex items-center relative overflow-hidden pt-20" data-testid="hero-section">
      {/* Background Car Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080" 
          alt="Luxury car background" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/90"></div>
      </div>
      <div className="road-line"></div>
      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="animate-slide-in"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight" data-testid="hero-title">
            Rent the Perfect Car
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {" "}in Minutes
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto" data-testid="hero-subtitle">
            Affordable, reliable, and stylish car rentals — available anytime, anywhere.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.button 
              whileHover={{ y: -2, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="gradient-btn px-8 py-4 rounded-xl text-primary-foreground font-semibold text-lg hover:shadow-lg transition-all"
              data-testid="hero-book-now"
            >
              Book Now
            </motion.button>
            <motion.button 
              whileHover={{ y: -2, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-xl bg-secondary text-secondary-foreground font-semibold text-lg hover:bg-secondary/80 transition-all border border-border"
              data-testid="hero-browse-fleet"
            >
              Browse Fleet
            </motion.button>
          </div>
        </motion.div>
        
        {/* Floating Car Silhouette */}
        <div className="absolute bottom-10 right-10 opacity-20 hidden lg:block">
          <motion.img 
            src="https://images.unsplash.com/photo-1553440569-bcc63803a83d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200" 
            alt="Luxury car silhouette" 
            className="w-64 h-32 object-contain filter brightness-50 animate-float"
            data-testid="hero-car-silhouette"
          />
        </div>
      </div>
    </section>
  );
}
