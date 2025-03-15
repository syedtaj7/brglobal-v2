import { motion, type Variant } from "framer-motion";
import type { ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
}

const variants: Record<string, Variant> = {
  hidden: {
    opacity: 0,
    y: 0,
    x: 0,
  },
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
  },
};

const getDirectionalVariants = (direction?: string) => {
  const distance = 50;

  switch (direction) {
    case "up":
      return {
        hidden: { ...variants.hidden, y: distance },
        visible: variants.visible,
      };
    case "down":
      return {
        hidden: { ...variants.hidden, y: -distance },
        visible: variants.visible,
      };
    case "left":
      return {
        hidden: { ...variants.hidden, x: distance },
        visible: variants.visible,
      };
    case "right":
      return {
        hidden: { ...variants.hidden, x: -distance },
        visible: variants.visible,
      };
    default:
      return {
        hidden: { ...variants.hidden, y: distance },
        visible: variants.visible,
      };
  }
};

export default function AnimatedSection({ 
  children, 
  className = "", 
  delay = 0,
  direction
}: AnimatedSectionProps) {
  const currentVariants = getDirectionalVariants(direction);

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={currentVariants}
      transition={{ 
        duration: 0.8,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}