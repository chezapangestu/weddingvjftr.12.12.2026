"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function PaperScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      style={{ scaleX: scrollYProgress }}
      className="fixed top-0 left-0 right-0 h-1 bg-[#F4E3C8] origin-left z-50 shadow-sm pointer-events-none"
    />
  );
}

type RevealDirection = "up" | "down" | "left" | "right";

interface TornRevealProps {
  children: ReactNode;
  delay?: number;
  direction?: RevealDirection;
  className?: string;
}

export function TornReveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: TornRevealProps) {
  const initialY = direction === "up" ? 28 : direction === "down" ? -28 : 0;
  const initialX = direction === "left" ? 24 : direction === "right" ? -24 : 0;

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: initialY,
        x: initialX,
        rotate: direction === "up" ? 0.8 : 0,
      }}
      whileInView={{ opacity: 1, y: 0, x: 0, rotate: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.75,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxPostcardProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

export function ParallaxPostcard({
  children,
  offset = 35,
  className = "",
}: ParallaxPostcardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

interface FloatingSketchProps {
  children: ReactNode;
  className?: string;
  duration?: number;
  yRange?: number;
}

export function FloatingSketch({
  children,
  className = "",
  duration = 5,
  yRange = 6,
}: FloatingSketchProps) {
  return (
    <motion.div
      animate={{
        y: [-yRange, yRange, -yRange],
        rotate: [-1.5, 1.5, -1.5],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
