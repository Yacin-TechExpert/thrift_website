import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { OrderModalProvider } from "@/components/providers/OrderModalProvider";
import OrderModal from "@/components/orders/OrderModal";
import SizeChartModal from "@/components/SizeChartModal";
import { ClerkProvider } from "@clerk/nextjs";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "North East Thrift Shop | Vintage & Streetwear",
  description:
    "Curated vintage and streetwear thrift pieces in Annaba. Unique finds, sustainable style.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" className={`${inter.variable} ${oswald.variable} h-full`}>
        <body className="flex min-h-full flex-col antialiased">
          <OrderModalProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <SizeChartModal />
            <OrderModal />
          </OrderModalProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
