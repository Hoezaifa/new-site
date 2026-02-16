import React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Archivo_Black } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"

import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const archivoBlack = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-archivo-black",
})

export const metadata: Metadata = {
  title: "Huzaifa Riaz | Graphic & UI/UX Designer Portfolio",
  description:
    "Portfolio of Huzaifa Riaz — Graphic Designer & UI/UX Designer specializing in branding, posters, and digital product design.",
}

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${archivoBlack.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
