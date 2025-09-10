import { motion } from "framer-motion";

export default function HowItWorks() {
  const steps = [
    {
      number: "1",
      title: "Choose Your Car",
      description: "Browse our extensive fleet and select the perfect vehicle for your needs and budget",
      colorClass: "bg-primary text-primary-foreground"
    },
    {
      number: "2",
      title: "Pick Your Dates",
      description: "Select your pickup and return dates, choose your location, and customize your rental",
      colorClass: "bg-accent text-accent-foreground"
    },
    {
      number: "3",
      title: "Drive Away",
      description: "Complete your booking, pick up your car, and enjoy the freedom of the open road",
      colorClass: "orange-gradient text-background"
    }
  ];

  return (
    <section className="py-20 bg-card" data-testid="how-it-works">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4"
            data-testid="how-it-works-title"
          >
            How It <span className="text-primary">Works</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
            data-testid="how-it-works-subtitle"
          >
            Get on the road in just three simple steps
          </motion.p>
        </div>

        <div className="relative step-timeline">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center md:text-left relative"
                data-testid={`step-${step.number}`}
              >
                <div className={`w-16 h-16 ${step.colorClass} rounded-full flex items-center justify-center mx-auto md:mx-0 mb-6 relative z-10`}>
                  <span className="text-2xl font-bold">{step.number}</span>
                </div>
                <h3 className="text-2xl font-bold mb-4" data-testid={`step-title-${step.number}`}>
                  {step.title}
                </h3>
                <p className="text-muted-foreground" data-testid={`step-description-${step.number}`}>
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
