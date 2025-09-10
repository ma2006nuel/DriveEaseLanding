import { motion } from "framer-motion";

interface CarCardProps {
  image: string;
  name: string;
  type: string;
  transmission: string;
  seats: string;
  price: string;
  onRent: () => void;
}

export default function CarCard({ image, name, type, transmission, seats, price, onRent }: CarCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="glassmorphism rounded-2xl overflow-hidden group cursor-pointer"
      data-testid={`car-card-${name.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="overflow-hidden">
        <motion.img 
          src={image} 
          alt={`${name} rental car`} 
          className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
          data-testid={`car-image-${name.toLowerCase().replace(/\s+/g, '-')}`}
        />
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-bold mb-2" data-testid={`car-name-${name.toLowerCase().replace(/\s+/g, '-')}`}>
          {name}
        </h3>
        <p className="text-muted-foreground mb-4" data-testid={`car-details-${name.toLowerCase().replace(/\s+/g, '-')}`}>
          {type} • {transmission} • {seats}
        </p>
        <div className="flex justify-between items-center">
          <span className="text-3xl font-bold text-primary" data-testid={`car-price-${name.toLowerCase().replace(/\s+/g, '-')}`}>
            {price}<span className="text-sm text-muted-foreground">/day</span>
          </span>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onRent}
            className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
            data-testid={`car-rent-button-${name.toLowerCase().replace(/\s+/g, '-')}`}
          >
            Rent Now
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
