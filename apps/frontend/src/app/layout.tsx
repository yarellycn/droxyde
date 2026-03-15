import type { Metadata } from "next";
import { Genos } from "next/font/google";
import "./globals.css";
import { SocketProvider } from "@/providers/SocketProvider";
import { AuthGate } from "@/providers/AuthGate";
import { ToastProvider } from "@/components/ui/ToastContext";
import { ServerProvider } from "@/hooks/useServerSocket";
import { UserProvider } from "@/hooks/useUserSocket";

const genos = Genos({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Droxyde (pas un clone)",
  description: "By Mpl1 - Epitech",
};

// RootLayout pour envelopper l'application avec les fournisseurs de contexte nécessaires (authentification, socket, toasts) et appliquer une police globale

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={genos.className}>
      <body className="min-h-screen bg-[radial-gradient(circle,var(--background-light)_0%,var(--background-dark)_100%)]">
      <ToastProvider>
        <AuthGate>
          <SocketProvider>
            <ServerProvider>
              <UserProvider>
                {children}
              </UserProvider>
            </ServerProvider>
          </SocketProvider>
        </AuthGate>
      </ToastProvider>
      </body>
    </html>
  );
}