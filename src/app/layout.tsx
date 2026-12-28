import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
export const metadata: Metadata = {
  title: "X COFFEE LAB — Coffee Beyond Ordinary",
  description: "Explore the art, science, and extraordinary world of specialty coffee.",
  openGraph: { title: "X COFFEE LAB", description: "Beyond Coffee. Into the Lab.", type: "website" }
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body><div className="announcement">COMPLIMENTARY THAILAND SHIPPING ON ORDERS OVER ฿1,500</div><Header/>{children}<Footer/></body></html>;
}
