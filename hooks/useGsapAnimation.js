"use client"

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

/**
 * Hook for creating fade-in animations triggered by scroll
 * @param {Object} options - Animation options
 * @param {string} options.trigger - CSS selector for the trigger element
 * @param {number} options.start - Start position (default: 'top 80%')
 * @param {number} options.duration - Animation duration in seconds (default: 0.8)
 * @param {string} options.ease - GSAP easing function (default: 'power2.out')
 */
export function useFadeInAnimation(options = {}) {
  const elementRef = useRef(null)
  
  useEffect(() => {
    if (!elementRef.current) return
    
    const defaults = {
      trigger: elementRef.current,
      start: 'top 80%',
      duration: 0.8,
      ease: 'power2.out',
    }
    
    const config = { ...defaults, ...options }
    
    const animation = gsap.fromTo(
      elementRef.current,
      { 
        opacity: 0,
        y: 50,
      },
      { 
        opacity: 1,
        y: 0,
        duration: config.duration,
        ease: config.ease,
        scrollTrigger: {
          trigger: config.trigger,
          start: config.start,
          toggleActions: 'play none none none',
        }
      }
    )
    
    return () => {
      animation.kill()
      if (animation.scrollTrigger) {
        animation.scrollTrigger.kill()
      }
    }
  }, [options])
  
  return elementRef
}

/**
 * Hook for creating staggered animations
 * @param {Object} options - Animation options
 * @param {string} options.childSelector - CSS selector for children elements
 * @param {number} options.staggerAmount - Delay between each animation (default: 0.1)
 */
export function useStaggerAnimation(options = {}) {
  const containerRef = useRef(null)
  
  useEffect(() => {
    if (!containerRef.current) return
    
    const defaults = {
      childSelector: '> *',
      staggerAmount: 0.1,
      start: 'top 80%',
      duration: 0.6,
      ease: 'power2.out',
    }
    
    const config = { ...defaults, ...options }
    
    const children = containerRef.current.querySelectorAll(config.childSelector)
    
    if (children.length === 0) return
    
    const animation = gsap.fromTo(
      children,
      { 
        opacity: 0,
        y: 30,
      },
      { 
        opacity: 1,
        y: 0,
        stagger: config.staggerAmount,
        duration: config.duration,
        ease: config.ease,
        scrollTrigger: {
          trigger: containerRef.current,
          start: config.start,
          toggleActions: 'play none none none',
        }
      }
    )
    
    return () => {
      animation.kill()
      if (animation.scrollTrigger) {
        animation.scrollTrigger.kill()
      }
    }
  }, [options])
  
  return containerRef
}

/**
 * Hook for creating parallax effect
 * @param {Object} options - Parallax options
 * @param {number} options.speed - Parallax speed factor (default: 0.5)
 */
export function useParallaxEffect(options = {}) {
  const elementRef = useRef(null)
  
  useEffect(() => {
    if (!elementRef.current) return
    
    const defaults = {
      speed: 0.5,
      start: 'top bottom',
      end: 'bottom top',
    }
    
    const config = { ...defaults, ...options }
    
    const animation = gsap.fromTo(
      elementRef.current,
      {
        y: 0,
      },
      {
        y: () => -window.innerHeight * config.speed,
        ease: 'none',
        scrollTrigger: {
          trigger: elementRef.current,
          start: config.start,
          end: config.end,
          scrub: true,
        }
      }
    )
    
    return () => {
      animation.kill()
      if (animation.scrollTrigger) {
        animation.scrollTrigger.kill()
      }
    }
  }, [options])
  
  return elementRef
} 