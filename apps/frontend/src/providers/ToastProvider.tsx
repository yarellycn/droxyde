"use client";

import { Achivement, ToastVariant } from "@/components/ui/Achivement";
import { createContext, useContext, useState, useCallback } from "react";

interface ToastData {
  id: string;
  tag: string;
  title: string;
  desc: string;
  variant: ToastVariant;
  icon: React.ReactNode;
}

const ToastContext = createContext<{
  push: (t: Omit<ToastData, "id">) => void;
}>({ push: () => {} });

export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const push = useCallback((t: Omit<ToastData, "id">) => {
    const id = crypto.randomUUID();
    setToasts((prev) => [{ ...t, id }, ...prev].slice(0, 5));
  }, []);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ push }}>
      {children}
      <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map((t) => (
          <div key={t.id} className="pointer-events-auto">
            <Achivement {...t} onDismiss={dismiss} />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
