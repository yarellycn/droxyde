"use client";

import { authClient } from "@/lib/auth-client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

// Routes accessibles sans être authentifié
const publicRoutes = ["/login", "/register"];

export function AuthGate({ children }: { children: React.ReactNode }) {
  const { data: session, isPending } = authClient.useSession();
  const pathname = usePathname();
  const router = useRouter();

  const isPublicRoute = publicRoutes.includes(pathname);

  useEffect(() => {
    if (!isPending) {
      if (!session && !isPublicRoute) {
        router.push("/login");
      } else if (session && isPublicRoute) {
        router.push("/dashboard");
      }
    }
  }, [session, isPending, isPublicRoute, router]);

  if (isPending) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-(--background-dark)">
        <div className="animate-pulse text-2xl text-white">Chargement...</div>
      </div>
    );
  }

  return <>{children}</>;
}
