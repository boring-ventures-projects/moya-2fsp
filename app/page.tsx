"use client"

import Link from "next/link"
import Image from "next/image"
import { Suspense, lazy, useEffect, useState } from "react"
import { motion } from "@/lib/motion"
import {
  ArrowRight,
  CheckCircle,
  CreditCard,
  DollarSign,
  Globe,
  Lock,
  MessageSquareText,
  Shield,
  Sparkles,
  Wallet,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useStaggerInView, useScrollInView, useAnimationVariant } from "@/hooks/useScrollAnimation"
import { AnimatedBorder } from "@/components/ui/animated-border"
import { FloatingElement } from "@/components/ui/floating-element"
import { GradientText } from "@/components/ui/gradient-text"

// Remove lazy-loaded 3D component
// const HeroScene = lazy(() => import("@/components/HeroScene"))

// Add this new background particles component
function BackgroundParticles() {
  const [particles, setParticles] = useState<{ top: string; left: string; delay: number; duration: number }[]>([]);

  useEffect(() => {
    // Generate particles only on the client side
    const newParticles = Array.from({ length: 12 }).map(() => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 3,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <>
      {particles.map((particle, i) => (
        <motion.div
          key={i}
          className="absolute h-2 w-2 rounded-full bg-white opacity-20"
          style={{
            top: particle.top,
            left: particle.left,
          }}
          animate={{
            opacity: [0.1, 0.3, 0.1],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: particle.delay,
          }}
        />
      ))}
    </>
  );
}

export default function Home() {
  // Animation hooks with proper type annotations
  const { 
    ref: heroRef, 
    inView: heroInView, 
    animation: heroAnimation 
  } = useScrollInView({ once: false, threshold: 0.3 }) as { 
    ref: React.RefObject<HTMLDivElement>; 
    inView: boolean; 
    animation: Record<string, any>; 
  }
  
  const { 
    containerRef: featuresRef, 
    inView: featuresInView, 
    containerAnimation, 
    childAnimation 
  } = useStaggerInView() as { 
    containerRef: React.RefObject<HTMLDivElement>; 
    inView: boolean; 
    containerAnimation: Record<string, any>; 
    childAnimation: Record<string, any>; 
  }
  
  const { 
    ref: solutionRef, 
    inView: solutionInView, 
    animation: solutionAnimation 
  } = useAnimationVariant('slideLeft') as { 
    ref: React.RefObject<HTMLDivElement>; 
    inView: boolean; 
    animation: Record<string, any>; 
  }
  
  const { 
    ref: solutionImageRef, 
    inView: solutionImageInView, 
    animation: solutionImageAnimation 
  } = useAnimationVariant('slideRight') as { 
    ref: React.RefObject<HTMLDivElement>; 
    inView: boolean; 
    animation: Record<string, any>; 
  }
  
  const { 
    containerRef: stepsRef, 
    inView: stepsInView, 
    containerAnimation: stepsContainer, 
    childAnimation: stepChild 
  } = useStaggerInView({ staggerChildren: 0.2, delayChildren: 0 }) as { 
    containerRef: React.RefObject<HTMLDivElement>; 
    inView: boolean; 
    containerAnimation: Record<string, any>; 
    childAnimation: Record<string, any>; 
  }
  
  const { 
    ref: ctaRef, 
    inView: ctaInView, 
    animation: ctaAnimation 
  } = useAnimationVariant('scale') as { 
    ref: React.RefObject<HTMLDivElement>; 
    inView: boolean; 
    animation: Record<string, any>; 
  }

  return (
    <div className="flex min-h-screen flex-col">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 font-bold text-xl"
          >
            <Wallet className="h-6 w-6 text-blue-500" />
            <span>GoPay</span>
          </motion.div>
          <nav className="hidden md:flex gap-6">
            <motion.div 
              className="flex gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ 
                duration: 0.5, 
                staggerChildren: 0.1,
                delayChildren: 0.2 
              }}
            >
              <motion.div variants={{ hidden: { opacity: 0, y: -10 }, visible: { opacity: 1, y: 0 } }}>
                <Link href="#problemas" className="text-sm font-medium hover:text-blue-500 transition-colors">
                  Problemas
                </Link>
              </motion.div>
              <motion.div variants={{ hidden: { opacity: 0, y: -10 }, visible: { opacity: 1, y: 0 } }}>
                <Link href="#solucion" className="text-sm font-medium hover:text-blue-500 transition-colors">
                  Solución
                </Link>
              </motion.div>
              <motion.div variants={{ hidden: { opacity: 0, y: -10 }, visible: { opacity: 1, y: 0 } }}>
                <Link href="#como-funciona" className="text-sm font-medium hover:text-blue-500 transition-colors">
                  Cómo Funciona
                </Link>
              </motion.div>
              <motion.div variants={{ hidden: { opacity: 0, y: -10 }, visible: { opacity: 1, y: 0 } }}>
                <Link href="#ventajas" className="text-sm font-medium hover:text-blue-500 transition-colors">
                  Ventajas
                </Link>
              </motion.div>
              <motion.div variants={{ hidden: { opacity: 0, y: -10 }, visible: { opacity: 1, y: 0 } }}>
                <Link href="#team" className="text-sm font-medium hover:text-blue-500 transition-colors">
                  Equipo
                </Link>
              </motion.div>
            </motion.div>
          </nav>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Button className="bg-gradient-to-r from-blue-400 to-blue-500 hover:from-blue-500 hover:to-blue-600">
              Acceso Anticipado
            </Button>
          </motion.div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 md:py-32 bg-gradient-to-b from-white to-blue-50 dark:from-gray-900 dark:to-gray-950">
          <div className="absolute inset-0 bg-grid-black/[0.02] dark:bg-grid-white/[0.02]" />
          <div className="container relative">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-20 items-center">
              <motion.div 
                ref={heroRef}
                initial="hidden"
                animate={heroInView ? "visible" : "hidden"}
                variants={heroAnimation}
                className="space-y-8"
              >
                <div className="space-y-6">
                  <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                    Tu acceso fácil y seguro al <GradientText>mundo cripto</GradientText>
                  </h1>
                  <p className="max-w-[600px] text-gray-500 dark:text-gray-400 md:text-xl">
                    GoPay te permite enviar, recibir y convertir criptomonedas sin necesidad de entender claves
                    privadas, gas fees ni configuraciones complicadas.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-blue-400 to-blue-500 hover:from-blue-500 hover:to-blue-600"
                  >
                    Acceso Anticipado
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <Button size="lg" variant="outline">
                    Conoce más
                  </Button>
                </div>
              </motion.div>
              <div className="relative mx-auto lg:mr-0">
                {/* Replace 3D scene with an image */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="relative w-full max-w-[350px] aspect-[1/2] overflow-hidden rounded-xl shadow-2xl"
                >
                  <Image
                    src="/placeholder.svg?height=700&width=350"
                    alt="GoPay App Interface"
                    width={350}
                    height={700}
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-blue-600/10 backdrop-blur-sm" />
                </motion.div>
                <div className="absolute -bottom-6 -right-6 h-32 w-32 rounded-full bg-gradient-to-r from-blue-400 to-blue-600 blur-3xl opacity-70" />
                <div className="absolute -top-6 -left-6 h-32 w-32 rounded-full bg-gradient-to-r from-blue-400 to-blue-600 blur-3xl opacity-70" />
              </div>
            </div>
          </div>
        </section>

        {/* Problems Section */}
        <section id="problemas" className="py-20 bg-white dark:bg-gray-950">
          <div className="container">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl font-bold tracking-tighter text-center mb-16"
            >
              Problemas que resolvemos
            </motion.h2>
            <motion.div 
              ref={featuresRef}
              initial="hidden"
              animate={featuresInView ? "visible" : "hidden"}
              variants={containerAnimation}
              className="grid md:grid-cols-3 gap-10"
            >
              <motion.div variants={childAnimation}>
                <AnimatedBorder glowColor="rgba(59, 130, 246, 0.5)">
                  <div className="flex flex-col items-center text-center p-6">
                    <FloatingElement yMovement={8} duration={3.5}>
                      <div className="h-16 w-16 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-6">
                        <Shield className="h-8 w-8 text-blue-500" />
                      </div>
                    </FloatingElement>
                    <h3 className="text-xl font-bold mb-3">Desconfianza en el entorno cripto</h3>
                    <p className="text-gray-500 dark:text-gray-400">
                      Eliminamos la incertidumbre con un sistema transparente y seguro.
                    </p>
                  </div>
                </AnimatedBorder>
              </motion.div>
              <motion.div variants={childAnimation}>
                <AnimatedBorder glowColor="rgba(6, 182, 212, 0.5)">
                  <div className="flex flex-col items-center text-center p-6">
                    <FloatingElement yMovement={8} duration={4}>
                      <div className="h-16 w-16 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-6">
                        <Globe className="h-8 w-8 text-blue-500" />
                      </div>
                    </FloatingElement>
                    <h3 className="text-xl font-bold mb-3">Interfaces confusas</h3>
                    <p className="text-gray-500 dark:text-gray-400">
                      Simplificamos la experiencia para que cualquiera pueda usar criptomonedas.
                    </p>
                  </div>
                </AnimatedBorder>
              </motion.div>
              <motion.div variants={childAnimation}>
                <AnimatedBorder glowColor="rgba(132, 204, 22, 0.5)">
                  <div className="flex flex-col items-center text-center p-6">
                    <FloatingElement yMovement={8} duration={4.5}>
                      <div className="h-16 w-16 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-6">
                        <DollarSign className="h-8 w-8 text-blue-500" />
                      </div>
                    </FloatingElement>
                    <h3 className="text-xl font-bold mb-3">Altos costos por transacción</h3>
                    <p className="text-gray-500 dark:text-gray-400">
                      Optimizamos cada operación para minimizar las comisiones y gastos.
                    </p>
                  </div>
                </AnimatedBorder>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Solution Section */}
        <section id="solucion" className="py-20 bg-blue-50 dark:bg-gray-900">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div 
                ref={solutionRef}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={solutionAnimation}
                className="space-y-8"
              >
                <h2 className="text-3xl font-bold tracking-tighter">Nuestra solución</h2>
                <p className="text-2xl font-medium text-blue-500">
                  Con GoPay no necesitas saber nada sobre blockchain.
                </p>
                <p className="text-gray-500 dark:text-gray-400">
                  Nuestro asistente con IA automatiza todo el proceso técnico, permitiéndote realizar operaciones con
                  criptomonedas de forma intuitiva y sin complicaciones. Tú solo indicas qué quieres hacer, y nosotros
                  nos encargamos de la parte técnica.
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Sin conocimientos técnicos</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Asistente IA integrado</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Operaciones simplificadas</span>
                  </div>
                </div>
              </motion.div>
              <motion.div 
                ref={solutionImageRef}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={solutionImageAnimation}
                className="relative mx-auto"
              >
                <div className="relative w-full max-w-[300px] aspect-[1/2] overflow-hidden rounded-xl shadow-xl">
                  <Image
                    src="/placeholder.svg?height=600&width=300"
                    alt="GoPay Interface Demo"
                    width={300}
                    height={600}
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-blue-600/10" />
                </div>
                <div className="absolute -z-10 -bottom-6 -right-6 h-32 w-32 rounded-full bg-gradient-to-r from-blue-400 to-blue-600 blur-3xl opacity-50" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* How it Works Section */}
        <section id="como-funciona" className="py-20 bg-white dark:bg-gray-950">
          <div className="container">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl font-bold tracking-tighter text-center mb-16"
            >
              Cómo funciona
            </motion.h2>
            <motion.div 
              ref={stepsRef}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stepsContainer}
              className="grid md:grid-cols-3 gap-8"
            >
              <motion.div variants={stepChild}>
                <AnimatedBorder glowColor="rgba(59, 130, 246, 0.5)" borderRadius="1rem">
                  <div className="relative p-6">
                    <div className="absolute -top-5 -left-5 h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold z-20">
                      1
                    </div>
                    <FloatingElement yMovement={5} xMovement={3} duration={4}>
                      <h3 className="text-xl font-bold mb-4 mt-2">Carga fondos desde PayPal o Wise</h3>
                      <p className="text-gray-500 dark:text-gray-400">
                        Conecta tu cuenta de PayPal o Wise para cargar fondos de manera rápida y segura.
                      </p>
                    </FloatingElement>
                    <CreditCard className="absolute bottom-4 right-4 h-8 w-8 text-blue-200 dark:text-blue-900" />
                  </div>
                </AnimatedBorder>
              </motion.div>
              <motion.div variants={stepChild}>
                <AnimatedBorder glowColor="rgba(99, 102, 241, 0.5)" borderRadius="1rem">
                  <div className="relative p-6">
                    <div className="absolute -top-5 -left-5 h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold z-20">
                      2
                    </div>
                    <FloatingElement yMovement={5} xMovement={3} duration={4.5} delay={0.1}>
                      <h3 className="text-xl font-bold mb-4 mt-2">Usa el asistente para hacer swaps y envíos</h3>
                      <p className="text-gray-500 dark:text-gray-400">
                        Nuestro asistente con IA te ayuda a realizar operaciones de forma sencilla y guiada.
                      </p>
                    </FloatingElement>
                    <MessageSquareText className="absolute bottom-4 right-4 h-8 w-8 text-blue-200 dark:text-blue-900" />
                  </div>
                </AnimatedBorder>
              </motion.div>
              <motion.div variants={stepChild}>
                <AnimatedBorder glowColor="rgba(6, 182, 212, 0.5)" borderRadius="1rem">
                  <div className="relative p-6">
                    <div className="absolute -top-5 -left-5 h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold z-20">
                      3
                    </div>
                    <FloatingElement yMovement={5} xMovement={3} duration={5} delay={0.2}>
                      <h3 className="text-xl font-bold mb-4 mt-2">Recibe fondos en tu moneda local</h3>
                      <p className="text-gray-500 dark:text-gray-400">
                        Convierte automáticamente tus cripto a tu moneda local y recíbelo en tu cuenta bancaria.
                      </p>
                    </FloatingElement>
                    <Sparkles className="absolute bottom-4 right-4 h-8 w-8 text-blue-200 dark:text-blue-900" />
                  </div>
                </AnimatedBorder>
              </motion.div>
            </motion.div>
          </div>
        </section>
        
        {/* Ventajas Section */}
        <section id="ventajas" className="py-20 bg-blue-50 dark:bg-gray-900">
          <div className="container">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl font-bold tracking-tighter text-center mb-16"
            >
              Ventajas de nuestra plataforma
            </motion.h2>
            <div className="max-w-3xl mx-auto text-center mb-12">
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="text-lg text-gray-700 dark:text-gray-300"
              >
                Una de las mayores preocupaciones con la tecnología Web3 es la gran curva de aprendizaje necesaria para utilizarla. 
                En GoPay, simplificamos todo este proceso para ti.
              </motion.p>
            </div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.2,
                  }
                }
              }}
              className="grid md:grid-cols-2 gap-8"
            >
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                }}
              >
                <AnimatedBorder glowColor="rgba(59, 130, 246, 0.5)" borderRadius="1rem">
                  <div className="p-6 h-full">
                    <h3 className="text-xl font-bold mb-4">Sin conocimientos técnicos requeridos</h3>
                    <p className="text-gray-500 dark:text-gray-400">
                      La mayoría de soluciones Web3 exigen entender conceptos como claves privadas, gas fees, nonces y confirmaciones de red. 
                      Con GoPay, todo esto es gestionado automáticamente por nuestro sistema inteligente.
                    </p>
                  </div>
                </AnimatedBorder>
              </motion.div>
              
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                }}
              >
                <AnimatedBorder glowColor="rgba(6, 182, 212, 0.5)" borderRadius="1rem">
                  <div className="p-6 h-full">
                    <h3 className="text-xl font-bold mb-4">Asistente IA especializado</h3>
                    <p className="text-gray-500 dark:text-gray-400">
                      Nuestro asistente con inteligencia artificial traduce tus instrucciones en lenguaje natural
                      a operaciones técnicas, permitiéndote realizar transacciones sin necesidad de aprender terminología especializada.
                    </p>
                  </div>
                </AnimatedBorder>
              </motion.div>
              
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                }}
              >
                <AnimatedBorder glowColor="rgba(132, 204, 22, 0.5)" borderRadius="1rem">
                  <div className="p-6 h-full">
                    <h3 className="text-xl font-bold mb-4">Optimización de costos automática</h3>
                    <p className="text-gray-500 dark:text-gray-400">
                      Las transacciones en blockchain pueden ser costosas si no están bien optimizadas. Nuestro sistema
                      selecciona automáticamente el mejor momento y método para realizar tus operaciones, minimizando costos.
                    </p>
                  </div>
                </AnimatedBorder>
              </motion.div>
              
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                }}
              >
                <AnimatedBorder glowColor="rgba(244, 114, 182, 0.5)" borderRadius="1rem">
                  <div className="p-6 h-full">
                    <h3 className="text-xl font-bold mb-4">Experiencia simplificada</h3>
                    <p className="text-gray-500 dark:text-gray-400">
                      Hemos rediseñado toda la experiencia de uso de tecnología blockchain para que sea tan simple como usar 
                      cualquier otra aplicación financiera tradicional, eliminando la complejidad inherente del Web3.
                    </p>
                  </div>
                </AnimatedBorder>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Team Section */}
        <section id="team" className="py-20 bg-white dark:bg-gray-950">
          <div className="container">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl font-bold tracking-tighter text-center mb-16"
            >
              Nuestro Equipo
            </motion.h2>
            <div className="max-w-3xl mx-auto text-center mb-12">
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="text-lg text-gray-700 dark:text-gray-300"
              >
                Un equipo con más de 25 años de experiencia combinada en fintech, blockchain y desarrollo de productos financieros. 
                Respaldados por instituciones líderes y empresas Fortune 500.
              </motion.p>
            </div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.2,
                  }
                }
              }}
              className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto"
            >
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                }}
              >
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transform transition-all hover:scale-105">
                  <div className="p-1 bg-gradient-to-r from-blue-400 to-blue-600">
                    <div className="relative w-32 h-32 mx-auto my-6 rounded-full overflow-hidden bg-blue-100 dark:bg-gray-700 border-4 border-white dark:border-gray-800">
                      <div className="absolute inset-0 flex items-center justify-center text-blue-500">
                        <span className="text-4xl font-bold">JD</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="text-xl font-bold">Juan Díaz</h3>
                    <p className="text-blue-500 font-medium mb-4">CEO & Fundador</p>
                    <div className="space-y-2 text-left mb-4">
                      <div className="flex items-start">
                        <div className="w-1 h-1 rounded-full bg-blue-500 mt-2 mr-2"></div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Ex-CTO de BlockFi y Wallet Tech</p>
                      </div>
                      <div className="flex items-start">
                        <div className="w-1 h-1 rounded-full bg-blue-500 mt-2 mr-2"></div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">MBA de Stanford University</p>
                      </div>
                      <div className="flex items-start">
                        <div className="w-1 h-1 rounded-full bg-blue-500 mt-2 mr-2"></div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">10+ años en desarrollo blockchain</p>
                      </div>
                    </div>
                    <div className="flex justify-center space-x-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                      <Link href="#" className="text-gray-400 hover:text-blue-500">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                        </svg>
                      </Link>
                      <Link href="#" className="text-gray-400 hover:text-blue-500">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"></path>
                          <rect width="4" height="12" x="2" y="9"></rect>
                          <circle cx="4" cy="4" r="2"></circle>
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                }}
              >
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transform transition-all hover:scale-105">
                  <div className="p-1 bg-gradient-to-r from-blue-400 to-blue-600">
                    <div className="relative w-32 h-32 mx-auto my-6 rounded-full overflow-hidden bg-blue-100 dark:bg-gray-700 border-4 border-white dark:border-gray-800">
                      <div className="absolute inset-0 flex items-center justify-center text-blue-500">
                        <span className="text-4xl font-bold">AL</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="text-xl font-bold">Ana López</h3>
                    <p className="text-blue-500 font-medium mb-4">CTO</p>
                    <div className="space-y-2 text-left mb-4">
                      <div className="flex items-start">
                        <div className="w-1 h-1 rounded-full bg-blue-500 mt-2 mr-2"></div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Investigadora en MIT Blockchain Lab</p>
                      </div>
                      <div className="flex items-start">
                        <div className="w-1 h-1 rounded-full bg-blue-500 mt-2 mr-2"></div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">PhD en Criptografía Aplicada</p>
                      </div>
                      <div className="flex items-start">
                        <div className="w-1 h-1 rounded-full bg-blue-500 mt-2 mr-2"></div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Ex Líder de Seguridad en ConsenSys</p>
                      </div>
                    </div>
                    <div className="flex justify-center space-x-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                      <Link href="#" className="text-gray-400 hover:text-blue-500">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                        </svg>
                      </Link>
                      <Link href="#" className="text-gray-400 hover:text-blue-500">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"></path>
                          <rect width="4" height="12" x="2" y="9"></rect>
                          <circle cx="4" cy="4" r="2"></circle>
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                }}
              >
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transform transition-all hover:scale-105">
                  <div className="p-1 bg-gradient-to-r from-blue-400 to-blue-600">
                    <div className="relative w-32 h-32 mx-auto my-6 rounded-full overflow-hidden bg-blue-100 dark:bg-gray-700 border-4 border-white dark:border-gray-800">
                      <div className="absolute inset-0 flex items-center justify-center text-blue-500">
                        <span className="text-4xl font-bold">MR</span>
                      </div>
                    </div>
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="text-xl font-bold">Miguel Rodríguez</h3>
                    <p className="text-blue-500 font-medium mb-4">CPO</p>
                    <div className="space-y-2 text-left mb-4">
                      <div className="flex items-start">
                        <div className="w-1 h-1 rounded-full bg-blue-500 mt-2 mr-2"></div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Ex-Director de Producto en Coinbase</p>
                      </div>
                      <div className="flex items-start">
                        <div className="w-1 h-1 rounded-full bg-blue-500 mt-2 mr-2"></div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">MSc en HCI de Carnegie Mellon</p>
                      </div>
                      <div className="flex items-start">
                        <div className="w-1 h-1 rounded-full bg-blue-500 mt-2 mr-2"></div>
                        <p className="text-sm text-gray-600 dark:text-gray-300">Asesor de 2 startups exitosas de DeFi</p>
                      </div>
                    </div>
                    <div className="flex justify-center space-x-3 pt-3 border-t border-gray-100 dark:border-gray-700">
                      <Link href="#" className="text-gray-400 hover:text-blue-500">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                        </svg>
                      </Link>
                      <Link href="#" className="text-gray-400 hover:text-blue-500">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"></path>
                          <rect width="4" height="12" x="2" y="9"></rect>
                          <circle cx="4" cy="4" r="2"></circle>
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-16 text-center"
            >
              <div className="inline-flex items-center px-6 py-3 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                <span className="font-medium">Respaldados por reconocidas instituciones financieras</span>
              </div>
              <div className="mt-8 flex flex-wrap justify-center gap-12 opacity-70">
                <div className="flex items-center justify-center h-10 w-24">
                  <p className="font-bold text-gray-400">BANCO XYZ</p>
                </div>
                <div className="flex items-center justify-center h-10 w-24">
                  <p className="font-bold text-gray-400">CAPITAL VC</p>
                </div>
                <div className="flex items-center justify-center h-10 w-24">
                  <p className="font-bold text-gray-400">FUND TECH</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Roadmap/Coming Soon Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-900">
          <div className="container">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl font-bold tracking-tighter text-center mb-6"
            >
              Próximos Lanzamientos
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-lg text-gray-700 dark:text-gray-300 text-center max-w-2xl mx-auto mb-16"
            >
              Mejorando constantemente nuestra plataforma para ofrecer soluciones adaptadas a diferentes necesidades.
            </motion.p>
            
            <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
              {/* Instituciones Card - Highlighted */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="col-span-1 md:col-span-3 lg:col-span-1"
              >
                <div className="group relative h-full bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transform transition-all hover:shadow-xl hover:translate-y-[-5px] border-2 border-blue-500">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-blue-600"></div>
                  <div className="absolute top-4 right-4 px-4 py-1 bg-blue-500 text-white text-sm rounded-full">
                    Q2 2024
                  </div>
                  <div className="p-8 pt-12">
                    <div className="flex flex-col h-full">
                      <h3 className="text-2xl font-bold mb-4 text-blue-600 dark:text-blue-400">
                        Instituciones Financieras
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-6 flex-grow">
                        APIs personalizadas y herramientas de integración para bancos y entidades financieras que buscan ofrecer acceso simplificado a blockchain a sus clientes.
                      </p>
                      <div className="space-y-3 mb-8">
                        <div className="flex items-start">
                          <div className="flex-shrink-0 h-5 w-5 mt-0.5 flex items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600">
                            <CheckCircle className="h-3 w-3" />
                          </div>
                          <p className="ml-3 text-sm text-gray-600 dark:text-gray-300">API segura para integraciones institucionales</p>
                        </div>
                        <div className="flex items-start">
                          <div className="flex-shrink-0 h-5 w-5 mt-0.5 flex items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600">
                            <CheckCircle className="h-3 w-3" />
                          </div>
                          <p className="ml-3 text-sm text-gray-600 dark:text-gray-300">Herramientas de compliance y KYC integradas</p>
                        </div>
                        <div className="flex items-start">
                          <div className="flex-shrink-0 h-5 w-5 mt-0.5 flex items-center justify-center rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600">
                            <CheckCircle className="h-3 w-3" />
                          </div>
                          <p className="ml-3 text-sm text-gray-600 dark:text-gray-300">Panel administrativo personalizable</p>
                        </div>
                      </div>
                      <Button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">
                        Solicitar acceso anticipado
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
              
              {/* Future Phase Cards - Blurred Coming Soon */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="md:col-span-3 lg:col-span-2 grid md:grid-cols-2 gap-8 h-full"
              >
                {/* Empresas Card - Coming Soon */}
                <div className="relative group h-full bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transform transition-all border border-gray-200 dark:border-gray-700">
                  <div className="absolute inset-0 backdrop-blur-[3px] bg-white/60 dark:bg-gray-800/60 z-10 flex flex-col items-center justify-center">
                    <span className="px-4 py-1 bg-blue-500/80 text-white text-sm rounded-full mb-3">
                      Próximamente
                    </span>
                    <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300">
                      Soluciones Empresariales
                    </h3>
                  </div>
                  <div className="p-6 pt-12 opacity-40">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-indigo-500"></div>
                    <div className="absolute top-4 right-4 px-4 py-1 bg-blue-500/70 text-white text-sm rounded-full">
                      Q3 2024
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-gray-200">Soluciones Empresariales</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Plataforma para empresas que necesitan gestionar pagos y operaciones B2B usando tecnologías blockchain.
                    </p>
                    <div className="space-y-2 mb-6">
                      <div className="flex items-center">
                        <div className="h-2 w-2 rounded-full bg-blue-500 mr-2"></div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Dashboard Empresarial</p>
                      </div>
                      <div className="flex items-center">
                        <div className="h-2 w-2 rounded-full bg-blue-500 mr-2"></div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Pagos Masivos</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Developers Card - Coming Soon */}
                <div className="relative group h-full bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transform transition-all border border-gray-200 dark:border-gray-700">
                  <div className="absolute inset-0 backdrop-blur-[3px] bg-white/60 dark:bg-gray-800/60 z-10 flex flex-col items-center justify-center">
                    <span className="px-4 py-1 bg-blue-500/80 text-white text-sm rounded-full mb-3">
                      Próximamente
                    </span>
                    <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300">
                      API para Desarrolladores
                    </h3>
                  </div>
                  <div className="p-6 pt-12 opacity-40">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-400 to-purple-500"></div>
                    <div className="absolute top-4 right-4 px-4 py-1 bg-blue-500/70 text-white text-sm rounded-full">
                      Q4 2024
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-gray-200">API para Desarrolladores</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      SDK y documentación para integrar funcionalidades blockchain en aplicaciones propias.
                    </p>
                    <div className="space-y-2 mb-6">
                      <div className="flex items-center">
                        <div className="h-2 w-2 rounded-full bg-blue-500 mr-2"></div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">SDK Multiplataforma</p>
                      </div>
                      <div className="flex items-center">
                        <div className="h-2 w-2 rounded-full bg-blue-500 mr-2"></div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Webhooks</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="col-span-1 md:col-span-3 text-center mt-12"
              >
                <Button 
                  variant="outline" 
                  className="border-blue-500 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950 px-8"
                >
                  Unirse a la lista de espera
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section - Enhanced version */}
        <section className="py-24 relative overflow-hidden">
          {/* Animated background with enhanced gradients */}
          <motion.div 
            className="absolute inset-0 z-0"
            style={{
              background: "linear-gradient(135deg, #1E40AF 0%, #3B82F6 25%, #60A5FA 50%, #3B82F6 75%, #1E40AF 100%)",
              backgroundSize: "400% 400%",
            }}
            animate={{
              backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
          />
          
          {/* Enhanced floating orbs with glow */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <FloatingElement yMovement={80} xMovement={40} duration={10}>
              <div className="absolute top-20 left-[20%] h-40 w-40 rounded-full bg-white opacity-10 blur-xl" />
            </FloatingElement>
            <FloatingElement yMovement={90} xMovement={50} duration={15} delay={2}>
              <div className="absolute bottom-20 right-[15%] h-52 w-52 rounded-full bg-white opacity-10 blur-xl" />
            </FloatingElement>
            <FloatingElement yMovement={60} xMovement={30} duration={12} delay={1}>
              <div className="absolute top-1/2 left-[65%] h-32 w-32 rounded-full bg-white opacity-10 blur-xl" />
            </FloatingElement>
            
            {/* Replace the randomly generated particles with client-side component */}
            <div className="absolute inset-0">
              <BackgroundParticles />
            </div>
          </div>
          
          <div className="container relative z-10">
            <motion.div 
              ref={ctaRef}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={ctaAnimation}
              className="max-w-3xl mx-auto text-center space-y-8"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white drop-shadow-md">
                Comienza tu viaje cripto hoy
              </h2>
              <p className="text-blue-100 text-lg md:text-xl">
                Sin complicaciones, sin conocimientos técnicos, solo una experiencia fluida e intuitiva.
              </p>
              <AnimatedBorder 
                glowColor="rgba(255, 255, 255, 0.7)" 
                borderRadius="9999px"
                containerClassName="inline-block"
              >
                <Button 
                  size="lg" 
                  className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-6 text-lg font-medium"
                >
                  Acceso Anticipado
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </AnimatedBorder>
              <div className="flex flex-wrap justify-center gap-4 md:gap-6 pt-4">
                <div className="flex items-center gap-2 backdrop-blur-sm bg-white/15 px-4 py-2 rounded-full border border-white/10 shadow-lg">
                  <Lock className="h-5 w-5 text-white" />
                  <span className="text-sm text-white">Seguro y encriptado</span>
                </div>
                <div className="flex items-center gap-2 backdrop-blur-sm bg-white/15 px-4 py-2 rounded-full border border-white/10 shadow-lg">
                  <CheckCircle className="h-5 w-5 text-white" />
                  <span className="text-sm text-white">Sin tarifas ocultas</span>
                </div>
                <div className="flex items-center gap-2 backdrop-blur-sm bg-white/15 px-4 py-2 rounded-full border border-white/10 shadow-lg">
                  <Shield className="h-5 w-5 text-white" />
                  <span className="text-sm text-white">Soporte 24/7</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
        
        {/* Footer - Enhanced version */}
        <footer className="bg-white dark:bg-gray-950 border-t">
          <div className="container py-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-8">
              <div>
                <div className="flex items-center gap-2 font-bold text-xl mb-6">
                  <Wallet className="h-6 w-6 text-blue-500" />
                  <span>GoPay</span>
                </div>
                <div className="space-y-4">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Tu gateway a las finanzas descentralizadas de forma simple.
                  </p>
                  <div className="flex space-x-4 pt-2">
                    <Link href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
                      <span className="sr-only">Twitter</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                      </svg>
                    </Link>
                    <Link href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
                      <span className="sr-only">LinkedIn</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"></path>
                        <rect width="4" height="12" x="2" y="9"></rect>
                        <circle cx="4" cy="4" r="2"></circle>
                      </svg>
                    </Link>
                    <Link href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
                      <span className="sr-only">Instagram</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"></path>
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-6">Enlaces</h3>
                <nav className="flex flex-col space-y-3">
                  <Link href="#" className="text-sm text-gray-500 hover:text-blue-500 transition-colors dark:text-gray-400">
                    Inicio
                  </Link>
                  <Link href="#problemas" className="text-sm text-gray-500 hover:text-blue-500 transition-colors dark:text-gray-400">
                    Problemas
                  </Link>
                  <Link href="#solucion" className="text-sm text-gray-500 hover:text-blue-500 transition-colors dark:text-gray-400">
                    Solución
                  </Link>
                  <Link href="#como-funciona" className="text-sm text-gray-500 hover:text-blue-500 transition-colors dark:text-gray-400">
                    Cómo Funciona
                  </Link>
                  <Link href="#ventajas" className="text-sm text-gray-500 hover:text-blue-500 transition-colors dark:text-gray-400">
                    Ventajas
                  </Link>
                  <Link href="#team" className="text-sm text-gray-500 hover:text-blue-500 transition-colors dark:text-gray-400">
                    Equipo
                  </Link>
                </nav>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-6">Recursos</h3>
                <nav className="flex flex-col space-y-3">
                  <Link href="#" className="text-sm text-gray-500 hover:text-blue-500 transition-colors dark:text-gray-400">
                    Documentación
                  </Link>
                  <Link href="#" className="text-sm text-gray-500 hover:text-blue-500 transition-colors dark:text-gray-400">
                    API
                  </Link>
                  <Link href="#" className="text-sm text-gray-500 hover:text-blue-500 transition-colors dark:text-gray-400">
                    Soporte
                  </Link>
                  <Link href="#" className="text-sm text-gray-500 hover:text-blue-500 transition-colors dark:text-gray-400">
                    Blog
                  </Link>
                  <Link href="#" className="text-sm text-gray-500 hover:text-blue-500 transition-colors dark:text-gray-400">
                    Tutoriales
                  </Link>
                </nav>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-6">Legal</h3>
                <nav className="flex flex-col space-y-3">
                  <Link href="#" className="text-sm text-gray-500 hover:text-blue-500 transition-colors dark:text-gray-400">
                    Privacidad
                  </Link>
                  <Link href="#" className="text-sm text-gray-500 hover:text-blue-500 transition-colors dark:text-gray-400">
                    Términos
                  </Link>
                  <Link href="#" className="text-sm text-gray-500 hover:text-blue-500 transition-colors dark:text-gray-400">
                    Cookies
                  </Link>
                  <Link href="#" className="text-sm text-gray-500 hover:text-blue-500 transition-colors dark:text-gray-400">
                    Compliance
                  </Link>
                </nav>
              </div>
            </div>
            <div className="border-t mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                © 2024 GoPay. Todos los derechos reservados.
              </p>
              <div className="mt-4 md:mt-0 flex items-center space-x-4">
                <span className="text-sm text-gray-500 dark:text-gray-400">Idioma:</span>
                <select className="text-sm bg-transparent border-none text-gray-500 dark:text-gray-400 focus:ring-0 focus:outline-none cursor-pointer">
                  <option value="es">Español</option>
                  <option value="en">English</option>
                </select>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
