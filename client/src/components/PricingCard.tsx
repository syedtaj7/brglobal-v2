import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { Link } from "wouter";

interface PricingCardProps {
  title: string;
  price: string;
  features: string[];
  popular?: boolean;
  delay?: number;
}

export default function PricingCard({
  title,
  price,
  features,
  popular = false,
  delay = 0,
}: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -10 }}
      className={`rounded-lg p-6 shadow-lg ${
        popular
          ? "bg-primary text-primary-foreground border-2 border-primary"
          : "bg-card text-card-foreground"
      }`}
    >
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <div className="mb-6">
        <span className="text-3xl font-bold">{price}</span>
        
      </div>

      <ul className="space-y-3 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-2">
            <Check className="h-5 w-5 flex-shrink-0" />
            <span className="text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      <Link href="/contact">
        <Button
          className={
            popular
              ? "bg-background text-foreground hover:bg-background/90 w-full"
              : "w-full"
          }
          size="lg"
        >
          Get Started
        </Button>
      </Link>
    </motion.div>
  );
}
