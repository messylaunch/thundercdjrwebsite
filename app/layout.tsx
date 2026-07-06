import type { Metadata } from "next";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { GarageProvider } from "@/lib/garage";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Thunder Chrysler Dodge Jeep Ram | Don't Dream It. Drive It.",
    template: "%s | Thunder CDJR",
  },
  description:
    "Thunder Chrysler Dodge Jeep Ram in Riverbend, CA. Shop new and used Chrysler, Dodge, Jeep, and Ram vehicles, build your Garage, and get real answers from a team that talks straight.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${oswald.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col bg-paper text-ink antialiased">
        <GarageProvider>
          <NavBar />
          <main className="flex-1">{children}</main>
          <Footer />
        </GarageProvider>
      </body>
    </html>
  );
}
