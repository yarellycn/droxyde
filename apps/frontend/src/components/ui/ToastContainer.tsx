"use client";
// Composant ToastContainer pour afficher les notifications toast à l'utilisateur
import Toast from "./Toast";
import { useToast } from "./ToastContext";

// Affiche les toasts présents dans le contexte en utilisant le composant Toast pour chaque notification


export default function ToastContainer() {
  const { toasts, removeToast } = useToast();

  // Affiche les toasts dans le coin supérieur droit de l'écran, avec un style différent selon le type de toast (erreur, succès, info)

  return (
    <div className="fixed top-4 right-4 z-50">
      {(toasts ?? []).map((toast) => (
        <Toast
          key={toast.id}
          id={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={removeToast}
        />
      ))}
    </div>
  );
}
