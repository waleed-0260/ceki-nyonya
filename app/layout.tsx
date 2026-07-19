import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/cart-context";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { CartSheet } from "@/components/cart-sheet";
import { Toaster } from "@/components/ui/sonner";

const fraunces = Fraunces({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const manrope = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CEKI Nyonya Restaurant — Traditional Nyonya Cuisine, George Town",
  description:
    "CEKI Nyonya Restaurant serves traditional, home-style Peranakan cuisine in the heart of George Town, Penang. Order online or reserve a table.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartSheet />
        </CartProvider>
        <Toaster position="bottom-right" richColors />
        <script async src="https://delivery-bot-frontend.vercel.app/embed.js" data-slug="spearing"></script>
      </body>
    </html>
  );
}
