import { motion } from "framer-motion";
import { fadeIn, contentFade } from "@/lib/animations";
import type { ReactNode } from "react";

interface PageTransitionProps {
  children: ReactNode;
  className?: string;
}

export default function PageTransition({ children, className = "" }: PageTransitionProps) {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={contentFade}
      className={className}
    >
      <motion.div
        variants={fadeIn("up")}
        className="w-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
