"use client";

import { motion } from "framer-motion";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface MaskedLineProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}

export function MaskedLine({
  children,
  delay = 0,
  className = "",
  immediate = false,
}: MaskedLineProps) {
  return (
    <span className={`block overflow-hidden pb-[0.06em] ${className}`}>
      {immediate ? (
        <motion.span
          className="block"
          initial={{ y: "105%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ duration: 0.72, delay, ease: EDITORIAL_EASE }}
        >
          {children}
        </motion.span>
      ) : (
        <motion.span
          className="block"
          initial={{ y: "105%", opacity: 0 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.7, delay, ease: EDITORIAL_EASE }}
        >
          {children}
        </motion.span>
      )}
    </span>
  );
}

interface EditorialRevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  immediate?: boolean;
}

export function EditorialReveal({
  children,
  delay = 0,
  y = 20,
  className = "",
  immediate = false,
}: EditorialRevealProps) {
  if (immediate) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}
