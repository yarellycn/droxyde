"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import ToastContainer from "./ToastContainer";

// ToastContext pour gérer les notifications toast dans l'application

type ToastType = "error" | "success" | "info";

interface Toast {
  id: number;
  message: string;
  type: ToastType;
}

interface ToastContextValue {
  addToast: (message: string, type?: ToastType) => void;
  removeToast: (id: number) => void;
  toasts: Toast[];
}

// Création du contexte pour les toasts avec une valeur par défaut null

const ToastContext = createContext<ToastContextValue | null>(null);


// Provider pour envelopper l'application et fournir les fonctions de gestion des toasts

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);



// Fonction pour supprimer un toast après un délai ou manuellement

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Fonction pour ajouter un toast avec un message et un type, et le supprimer après 4 secondes

  const addToast = useCallback((message: string, type: ToastType = "error") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => removeToast(id), 4000);
  }, [removeToast]);
  
  return (
    
    // Fournit les fonctions addToast, removeToast et la liste des toasts aux composants enfants via le contexte
    <ToastContext.Provider value={{ addToast, removeToast, toasts }}>
        {children}
        <ToastContainer />
    </ToastContext.Provider>
  );
}
// Hook personnalisé pour utiliser le contexte des toasts dans les composants 
export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast doit être utilisé dans un ToastProvider");
  return context;
}