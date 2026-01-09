"use client"

// This is a wrapper file that re-exports specific parts of framer-motion
// using named exports to avoid the "export *" issue in client components

import {
  motion,
  AnimatePresence,
  useInView,
  useAnimate,
  useAnimation,
  animate,
  stagger,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useMotionTemplate,
  type Variant,
  type Variants,
  type MotionProps,
  type AnimationControls,
} from 'framer-motion'

export {
  motion,
  AnimatePresence,
  useInView,
  useAnimate,
  useAnimation,
  animate,
  stagger,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useMotionTemplate,
  type Variant,
  type Variants,
  type MotionProps,
  type AnimationControls,
} 