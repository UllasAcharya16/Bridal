import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Palini Acharya Makeover | Luxury Bridal Makeup Artist",
  description: "Exquisite bridal makeup services, sangeet transformations, and editorial styling by Palini Acharya. Melding royal luxury, champagne accents, and natural elegance for premium bridal consultations.",
  keywords: ["Palini Acharya Makeover", "Bridal Makeup Artist", "Luxury Wedding Makeup", "Indian Bridal Makeup", "Sangeet Makeup", "Bridal Consultation", "Professional Makeup Studio"],
  authors: [{ name: "Palini Acharya" }],
  creator: "Palini Acharya Makeover",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      style={{ scrollBehavior: 'smooth' }}
    >
      <body className="min-h-full flex flex-col font-sans transition-colors duration-300">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
