import { motion } from "framer-motion";

export default function SpecialOffers() {
  const offers = [
    {
      title: "Weekend Getaway",
      discount: "20% Off SUVs",
      description: "Perfect for family adventures and road trips. Book any SUV for weekend rentals and save big.",
      buttonText: "Claim Offer",
      buttonClass: "orange-gradient text-background",
      accentClass: "bg-accent/10"
    },
    {
      title: "Luxury for Less",
      discount: "Drive a BMW from $80/day",
      description: "Experience premium luxury at an unbeatable price. Limited-time offer on select BMW models.",
      buttonText: "Claim Offer",
      buttonClass: "gradient-btn text-primary-foreground",
      accentClass: "bg-primary/10"
    }
  ];

  return (
    <section className="py-20 bg-card" data-testid="special-offers">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4"
            data-testid="offers-title"
          >
            Special <span className="text-primary">Offers</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
            data-testid="offers-subtitle"
          >
            Limited-time deals and promotions to make your rental even more affordable
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {offers.map((offer, index) => (
            <motion.div
              key={offer.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glassmorphism p-8 rounded-2xl relative overflow-hidden"
              data-testid={`offer-${offer.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="relative z-10">
                <h3 className="text-3xl font-bold mb-4" data-testid={`offer-title-${offer.title.toLowerCase().replace(/\s+/g, '-')}`}>
                  {offer.title}
                </h3>
                <p className="text-xl text-primary mb-4" data-testid={`offer-discount-${offer.title.toLowerCase().replace(/\s+/g, '-')}`}>
                  {offer.discount}
                </p>
                <p className="text-muted-foreground mb-6" data-testid={`offer-description-${offer.title.toLowerCase().replace(/\s+/g, '-')}`}>
                  {offer.description}
                </p>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`${offer.buttonClass} px-6 py-3 rounded-lg font-semibold transition-all`}
                  data-testid={`offer-button-${offer.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {offer.buttonText}
                </motion.button>
              </div>
              <div className={`absolute top-0 right-0 w-32 h-32 ${offer.accentClass} rounded-full -mr-16 -mt-16`}></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
