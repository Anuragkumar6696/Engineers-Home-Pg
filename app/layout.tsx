import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Engineer's Home PG | Premium Student Accommodation in Rohini, Delhi",
  description:
    "Best PG in Rohini, Delhi. Comfortable rooms, home-cooked food, gym, WiFi, and all amenities. Near MAIT & Maharaja Agrasen Institute. Established since 2011.",
  keywords: [
    "PG in Rohini",
    "Student PG Delhi",
    "Hostel Rohini",
    "Engineer's Home PG",
    "MAIT PG",
    "Maharaja Agrasen PG",
  ],
  authors: [{ name: "Engineer's Home PG" }],
  openGraph: {
    title: "Engineer's Home PG - Your Second Home in Rohini",
    description:
      "Premium student accommodation with 4 meals daily, gym, WiFi & more. Rated 4.7★ on Google.",
    type: "website",
    locale: "en_IN",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  )
}
