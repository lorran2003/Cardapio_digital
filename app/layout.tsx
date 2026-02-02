import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import CartProvider from "@/hooks/CartProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BurgerHub | O Melhor Hambúrguer da Cidade",
  description: "Peça os melhores hambúrgueres artesanais online. Rápido, fácil e delicioso.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className={`${inter.className} bg-zinc-950 text-zinc-50 antialiased selection:bg-yellow-500/30 selection:text-yellow-200`}>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
