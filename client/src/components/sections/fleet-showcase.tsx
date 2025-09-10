import { motion } from "framer-motion";
import CarCard from "@/components/ui/car-card";

export default function FleetShowcase() {
  const cars = [
    {
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
      name: "BMW 3 Series",
      type: "Luxury",
      transmission: "Automatic",
      seats: "5 Seats",
      price: "$89"
    },
    {
      image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
      name: "Range Rover Evoque",
      type: "SUV",
      transmission: "Automatic",
      seats: "7 Seats",
      price: "$129"
    },
    {
      image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
      name: "Honda Civic",
      type: "Compact",
      transmission: "Automatic",
      seats: "5 Seats",
      price: "$39"
    },
    {
      image: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
      name: "Porsche 911",
      type: "Sports",
      transmission: "Manual",
      seats: "2 Seats",
      price: "$299"
    },
    {
      image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
      name: "Tesla Model 3",
      type: "Electric",
      transmission: "Automatic",
      seats: "5 Seats",
      price: "$119"
    },
    {
      image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
      name: "Mercedes G-Class",
      type: "Luxury SUV",
      transmission: "Automatic",
      seats: "5 Seats",
      price: "$199"
    }
  ];

  const handleRent = (carName: string) => {
    console.log(`Renting ${carName}`);
  };

  return (
    <section id="fleet" className="py-20 bg-card" data-testid="fleet-showcase">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4"
            data-testid="fleet-title"
          >
            Our Premium <span className="text-primary">Fleet</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
            data-testid="fleet-subtitle"
          >
            Choose from our diverse collection of vehicles, from efficient compacts to luxurious SUVs
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cars.map((car, index) => (
            <motion.div
              key={car.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <CarCard
                {...car}
                onRent={() => handleRent(car.name)}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
