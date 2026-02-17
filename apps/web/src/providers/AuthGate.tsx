"use client";

import { authClient } from "@/lib/auth-client";

export function AuthGate({ children }: { children: React.ReactNode }) {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return <div>Loading...</div>;
  }

  return <>{children}</>;
}
