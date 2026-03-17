import type { Metadata } from "next";
import { Genos } from "next/font/google";
import "./globals.css";
import { SocketProvider } from "@/providers/SocketProvider";
import { AuthGate } from "@/providers/AuthGate";
import { ToastProvider } from "@/components/ui/ToastContext";
import { ServerProvider } from "@/hooks/useServerSocket";
import { UserProvider } from "@/hooks/useUserSocket";
import { NextIntlClientProvider } from "next-intl";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import { cookies } from "next/headers";
import { messages, AppLocale } from "@/messages";

const genos = Genos({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Droxyde (pas un clone)",
  description: "By Mpl1 - Epitech",
};

// RootLayout pour envelopper l'application avec les fournisseurs de contexte nécessaires (authentification, socket, toasts) et appliquer une police globale

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Récupérer la locale à partir des cookies pour l'utiliser dans le NextIntlClientProvider et permettre la traduction de l'application en fonction de la langue sélectionnée par l'utilisateur
  const locale: AppLocale =
    ((await cookies()).get("locale")?.value as AppLocale) || "en";

  return (
    <html lang="en" className={genos.className}>
      <body className="min-h-screen bg-[radial-gradient(circle,var(--background-light)_0%,var(--background-dark)_100%)]">
        <NextIntlClientProvider locale={locale} messages={messages[locale]}>
          <ToastProvider>
            <AuthGate>
              <SocketProvider>
                <ServerProvider>
                  <UserProvider>
                    <div className="w-full flex justify-end p-4">
                      <LanguageSwitcher />
                    </div>
                    {children}
                  </UserProvider>
                </ServerProvider>
              </SocketProvider>
            </AuthGate>
          </ToastProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
