"use client"

import React from "react"
import { motion } from "@/lib/motion"
import { cn } from "@/lib/utils"

interface FloatingElementProps {
  children: React.ReactNode
  className?: string
  xMovement?: number
  yMovement?: number
  duration?: number
  delay?: number
}

export function FloatingElement({
  children,
  className,
  xMovement = 5,
  yMovement = 10,
  duration = 4,
  delay = 0,
}: FloatingElementProps) {
  return (
    <motion.div
      className={cn("", className)}
      animate={{
        y: [`${-yMovement/2}px`, `${yMovement/2}px`, `${-yMovement/2}px`],
        x: [`${-xMovement/2}px`, `${xMovement/2}px`, `${-xMovement/2}px`],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      {children}
    </motion.div>
  )
} 