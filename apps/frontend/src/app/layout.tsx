import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Providers from "@/components/Providers";
import AgeVerification from "@/components/ui/AgeVerification";


const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "LA YAPITA | Licores Premium & Delivery",
  description: "La mejor selección de licores con entrega express en la puerta de tu casa.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${inter.variable} ${outfit.variable} antialiased`}
      >
        <Providers>
          <AgeVerification />
          <Header />
          <main>{children}</main>
        </Providers>

      </body>
    </html>
  );
}
