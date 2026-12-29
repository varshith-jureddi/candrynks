import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import "swiper/css";
import { CartProvider } from "@/store/cartStore";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { Preloader } from "@/components/layout/Preloader";
import { RouteTransition } from "@/components/layout/RouteTransition";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { NavDrawer } from "@/components/layout/NavDrawer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { CreditsModal } from "@/components/layout/CreditsModal";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "candrynks — Regular Sodas That Are Like Candies",
  description:
    "Crisp sparkling sodas crafted with real fruit extracts and organic cane sugar that taste straight like your favorite candy-shop treats. Sour Apple, Peach Ring, Cotton Candy & Blue Raspberry.",
  openGraph: {
    title: "candrynks — Regular Sodas That Are Like Candies",
    description:
      "Nostalgic candy flavor in a crisp, sparkling 355ml can. Free shipping on orders $35+.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className="font-sans antialiased bg-[#fef7e6] text-[#0e0e0e] overflow-x-hidden">
        <CartProvider>
          <SmoothScrollProvider>
            <Preloader />
            <RouteTransition />
            <AnnouncementBar />
            <Header />
            <NavDrawer />
            <CartDrawer />
            <CreditsModal />
            <main>{children}</main>
          </SmoothScrollProvider>
        </CartProvider>
      </body>
    </html>
  );
}
