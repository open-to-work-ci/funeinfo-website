"use client";

import { motion } from "motion/react";
import { useReducedMotion } from "@/components/ui/use-reduced-motion";

/**
 * Fond violet du bloc « Rejoignez-nous » : se déploie en scaleX depuis la gauche
 * à l'entrée dans l'écran (rendu statique si prefers-reduced-motion).
 */
export default function JoinUsPanel({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      data-motion
      aria-hidden
      className={className}
      style={{ originX: 0 }}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={reduce ? { duration: 0 } : { duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
