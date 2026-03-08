"use client";

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

interface AnimatedPanelProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}

export function AnimatedPanel({ 
  children, 
  className, 
  delay = 0, 
  direction = 'up',
  ...props 
}: AnimatedPanelProps) {
  
  const getVariants = () => {
    switch (direction) {
      case 'up': return { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 }};
      case 'down': return { hidden: { opacity: 0, y: -30 }, visible: { opacity: 1, y: 0 }};
      case 'left': return { hidden: { opacity: 0, x: 30 }, visible: { opacity: 1, x: 0 }};
      case 'right': return { hidden: { opacity: 0, x: -30 }, visible: { opacity: 1, x: 0 }};
      case 'none': return { hidden: { opacity: 0 }, visible: { opacity: 1 }};
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      variants={getVariants()}
      className={cn("w-full h-full", className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
