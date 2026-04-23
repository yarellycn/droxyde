import type { Metadata } from "next";
import "./globals.css";
import { AuthGate } from "@/providers/AuthGate";
import { ToastProvider } from "@/components/ui/ToastContext";
import { UserProvider } from "@/hooks/useUserSocket";
import { NextIntlClientProvider } from "next-intl";
import { cookies } from "next/headers";
import { messages, AppLocale } from "@/messages";
import { ServerProvider } from "@/hooks/useServerSocket";
import ServerList from "@/components/features/server/ServerList";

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
    <html lang="en">
      <body>
        <NextIntlClientProvider locale={locale} messages={messages[locale]}>
          <ToastProvider>
            <AuthGate>
              <UserProvider>
                <ServerProvider>
                  <div className="flex">
                    <ServerList />
                    <div className="flex-1">{children}</div>
                  </div>
                </ServerProvider>
              </UserProvider>
            </AuthGate>
          </ToastProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
