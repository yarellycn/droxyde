interface ToastProps {
  id: number;
  message: string;
  type: "error" | "success" | "info";
  onClose: (id: number) => void;
}

// Composant Toast pour afficher une notification toast avec un message, un type et un bouton de fermeture

export default function Toast({ id, message, type, onClose }: ToastProps) {
  return (
    <div
      className={`fixed top-4 right-4 z-50 p-4 rounded shadow-lg text-white flex items-center gap-3 ${
        type === "error"
          ? "bg-red-500"
          : type === "success"
          ? "bg-green-500"
          : "bg-blue-500"
      }`}
    > 
      <span className="flex-1">{message}</span>
      <button
        onClick={() => onClose(id)}
        className="font-bold hover:opacity-80"
      >
        ✕
      </button>
    </div>
  );
}
