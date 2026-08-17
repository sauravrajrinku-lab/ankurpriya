import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import WhatsAppFAB from "@/components/WhatsAppFAB";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ankur Priya Textile | Wholesale Ethnic Wear Manufacturer Surat & Jaipur",
  description:
    "Buy wholesale Sarees, Kurtis, Salwar Kameez, Dress Materials & Mens Wear at direct Surat factory prices. Worldwide delivery & Cash On Delivery (COD) available.",
  keywords: [
    "wholesale ethnic wear",
    "Indian clothing manufacturer",
    "Ankur Priya Textile",
    "wholesale saree",
    "wholesale kurti",
    "Surat textile market",
    "Salwar kameez supplier",
    "Jaipuri cotton suits",
    "Boutique wholesale supplier",
    "COD wholesale ethnic wear"
  ],
  authors: [{ name: "Ankur Priya Textile" }],
  openGraph: {
    title: "Ankur Priya Textile - Wholesale Ethnic Wear",
    description: "India's Trusted Wholesale Ethnic Wear Destination. Direct factory rates for Sarees, Kurtis & Suits.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col font-sans bg-white text-charcoal antialiased">
        <AnnouncementBar />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
        <WhatsAppFAB />
      </body>
    </html>
  );
}
