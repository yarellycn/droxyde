import type { Metadata } from "next";
import { Genos } from "next/font/google";
import "./globals.css";
import { SocketProvider } from "@/providers/SocketProvider";
import { AuthGate } from "@/providers/AuthGate";

const genos = Genos({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Droxyde (pas un clone)",
  description: "By Mpl1 - Epitech",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={genos.className}>
      <body className="min-h-screen bg-[radial-gradient(circle,var(--background-light)_0%,var(--background-dark)_100%)]">
        <AuthGate>
          <SocketProvider>
            {children}
          </SocketProvider>
        </AuthGate>
      </body>
    </html>
  );
}