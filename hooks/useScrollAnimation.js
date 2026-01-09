"use client"

import { useInView } from '@/lib/motion'
import { useRef } from 'react'

/**
 * Hook for triggering animations when an element comes into view
 * @param {Object} options - Options for the useInView hook
 * @param {number} options.threshold - Visibility threshold (0-1, default: 0.2)
 * @param {boolean} options.once - Whether to trigger only once (default: true)
 * @returns {Object} - { ref, inView, entry, animation }
 */
export function useScrollInView(options = {}) {
  const ref = useRef(null)
  
  const defaults = {
    threshold: 0.2,
    once: true,
    margin: '-100px 0px -100px 0px'
  }
  
  const config = { ...defaults, ...options }
  const inView = useInView(ref, config)
  
  // Common animation variants for elements
  const animation = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.1, 0.25, 1.0]
      }
    }
  }
  
  return { ref, inView, animation }
}

/**
 * Hook for creating staggered children animations with Framer Motion
 * @param {Object} options - Animation options
 * @param {number} options.staggerChildren - Delay between each child animation (default: 0.1)
 * @param {number} options.delayChildren - Initial delay before starting animations (default: 0)
 * @returns {Object} - { containerRef, inView, containerAnimation, childAnimation }
 */
export function useStaggerInView(options = {}) {
  const containerRef = useRef(null)
  
  const defaults = {
    threshold: 0.1,
    once: true,
    margin: '-100px 0px -100px 0px',
    staggerChildren: 0.1,
    delayChildren: 0
  }
  
  const config = { ...defaults, ...options }
  const inView = useInView(containerRef, {
    threshold: config.threshold,
    once: config.once,
    margin: config.margin
  })
  
  // Container animation that includes staggered children
  const containerAnimation = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: config.staggerChildren,
        delayChildren: config.delayChildren,
      }
    }
  }
  
  // Child animation that will be staggered
  const childAnimation = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  }
  
  return { containerRef, inView, containerAnimation, childAnimation }
}

/**
 * Hook for creating various scroll-driven animations
 * @param {string} type - Animation type ('fadeIn', 'slideUp', 'scale', etc.)
 * @param {Object} options - Additional options for the animation
 * @returns {Object} - { ref, inView, animation }
 */
export function useAnimationVariant(type = 'fadeIn', options = {}) {
  const { ref, inView } = useScrollInView(options)
  
  // Define animation variants
  const animations = {
    fadeIn: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { duration: 0.5, ease: 'easeInOut' }
      }
    },
    slideUp: {
      hidden: { opacity: 0, y: 50 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: 'easeOut' }
      }
    },
    slideLeft: {
      hidden: { opacity: 0, x: 50 },
      visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.5, ease: 'easeOut' }
      }
    },
    slideRight: {
      hidden: { opacity: 0, x: -50 },
      visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.5, ease: 'easeOut' }
      }
    },
    scale: {
      hidden: { opacity: 0, scale: 0.8 },
      visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.5, ease: [0.175, 0.885, 0.32, 1.275] }
      }
    },
    flip: {
      hidden: { opacity: 0, rotateX: 90 },
      visible: {
        opacity: 1,
        rotateX: 0,
        transition: { duration: 0.7, ease: 'easeOut' }
      }
    }
  }
  
  return { ref, inView, animation: animations[type] || animations.fadeIn }
} 