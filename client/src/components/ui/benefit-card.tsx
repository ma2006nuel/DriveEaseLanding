import { motion } from "framer-motion";
import { ReactNode } from "react";

interface BenefitCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  colorClass?: string;
  index?: number;
}

export default function BenefitCard({ icon, title, description, colorClass = "bg-primary/20 text-primary", index = 0 }: BenefitCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="text-center p-6"
      data-testid={`benefit-card-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className={`w-16 h-16 ${colorClass} rounded-full flex items-center justify-center mx-auto mb-4`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2" data-testid={`benefit-title-${title.toLowerCase().replace(/\s+/g, '-')}`}>
        {title}
      </h3>
      <p className="text-muted-foreground" data-testid={`benefit-description-${title.toLowerCase().replace(/\s+/g, '-')}`}>
        {description}
      </p>
    </motion.div>
  );
}
