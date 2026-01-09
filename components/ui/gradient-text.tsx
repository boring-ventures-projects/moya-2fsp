"use client"

import React from "react"
import { motion } from "@/lib/motion"
import { cn } from "@/lib/utils"

interface GradientTextProps {
  children: React.ReactNode
  className?: string
  from?: string
  via?: string
  to?: string
  animate?: boolean
  duration?: number
  animateDirection?: "left-right" | "radial"
}

export function GradientText({
  children,
  className,
  from = "#3B82F6",
  via = "#8B5CF6",
  to = "#EC4899",
  animate = true,
  duration = 8,
  animateDirection = "left-right",
}: GradientTextProps) {
  
  // Animation variants for different directions
  const gradientAnimation = {
    "left-right": {
      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
    },
    "radial": {
      backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
    },
  }
  
  const gradient = 
    animateDirection === "left-right" 
      ? `linear-gradient(90deg, ${from}, ${via}, ${to})`
      : `radial-gradient(circle, ${from}, ${via}, ${to})`
  
  return (
    <motion.span
      className={cn(
        "inline-block text-transparent bg-clip-text bg-gradient-to-r",
        className
      )}
      style={{
        backgroundImage: gradient,
        backgroundSize: "200% 200%",
      }}
      animate={animate ? gradientAnimation[animateDirection] : undefined}
      transition={animate ? {
        duration,
        repeat: Infinity,
        ease: "linear",
      } : undefined}
    >
      {children}
    </motion.span>
  )
} 