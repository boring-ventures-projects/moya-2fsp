import type { Metadata } from 'next'
import type React from "react"
import "@/app/globals.css"
import { Inter } from "next/font/google"
import { Providers } from "@/components/providers"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "GoPay - Tu acceso fácil y seguro al mundo cripto",
  description:
    "GoPay te permite enviar, recibir y convertir criptomonedas sin necesidad de entender claves privadas, gas fees ni configuraciones complicadas.",
  generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
