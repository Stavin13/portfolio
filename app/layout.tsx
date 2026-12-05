import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" })
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap"
})

export const metadata: Metadata = {
  metadataBase: new URL("https://stavinfernandesportfolio.vercel.app"),
  title: "Stavin Fernandes — Independent Security Researcher",
  description: "Open-source vulnerability auditing and coordinated disclosure. Published advisory with reporter credit; co-authored fix shipped in v0.13.5. 7 projects audited, 8 verified vulnerabilities.",
  generator: "v0.dev",
  keywords: ["Independent Security Researcher", "Vulnerability Research", "Coordinated Disclosure", "Open-Source Security", "Terminal Security", "Malware Analysis", "Stavin Fernandes"],
  authors: [{ name: "Stavin Fernandes" }],
  creator: "Stavin Fernandes",
  robots: "index, follow",
  openGraph: {
    type: "website",
    title: "Stavin Fernandes — Independent Security Researcher",
    description: "Open-source vulnerability auditing and coordinated disclosure. Published advisory with reporter credit; co-authored fix shipped in v0.13.5. 7 projects audited, 8 verified vulnerabilities."
  }
}

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Analytics />
          <SpeedInsights />
        </ThemeProvider>
      </body>
    </html>
  )
}
