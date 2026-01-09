"use client"

import React from "react"
import { motion } from "@/lib/motion"
import { cn } from "@/lib/utils"

interface AnimatedBorderProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  className?: string
  glowColor?: string
  borderRadius?: string
  containerClassName?: string
  duration?: number
  pulseIntensity?: number
}

export function AnimatedBorder({
  children,
  className,
  glowColor = "rgba(59, 130, 246, 0.5)", // Default blue glow
  borderRadius = "0.75rem",
  containerClassName,
  duration = 2.5,
  pulseIntensity = 1.1,
  ...props
}: AnimatedBorderProps) {
  return (
    <div className={cn("relative p-[1px] group", containerClassName)} {...props}>
      {/* Animated border gradient */}
      <motion.div
        className="absolute inset-0 rounded-[inherit] z-[1] opacity-60 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          backgroundImage: `linear-gradient(to right, ${glowColor}, rgba(99, 102, 241, 0.8), ${glowColor})`,
          borderRadius,
        }}
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 rounded-[inherit] z-0 opacity-25 blur-md"
        style={{
          backgroundImage: `linear-gradient(to right, ${glowColor}, rgba(99, 102, 241, 0.8), ${glowColor})`,
          borderRadius,
        }}
        animate={{ 
          scale: [1, pulseIntensity, 1],
          opacity: [0.25, 0.4, 0.25],
        }}
        transition={{
          duration: duration * 1.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Content */}
      <div
        className={cn(
          "relative z-10 h-full bg-white dark:bg-gray-950 rounded-[inherit]",
          className
        )}
        style={{ borderRadius }}
      >
        {children}
      </div>
    </div>
  )
} 