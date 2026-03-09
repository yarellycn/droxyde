import { Check, Info } from "lucide-react";
import { TriangleAlert } from "lucide-react";
import { X } from "lucide-react";

export default function Texthelper({
  message,
  type,
}: {
  message?: string;
  type?: string;
}) {
  return (
    <>
      {type?.toLowerCase() == "info" ? (
        <p className="flex gap-1.5 items-center text-sm w-full text-gray-600">
          <Info size="16" /> {message}
        </p>
      ) : type?.toLowerCase() == "warning" ? (
        <p className="flex gap-1.5 items-center text-sm w-full text-orange-600">
          <TriangleAlert size="16" /> {message}
        </p>
      ) : (
        type?.toLowerCase() == "error" ? (
          <p className="flex gap-1.5 items-center text-sm w-full text-red-600">
            <X size="18" /> {message}
          </p>
        ) : type?.toLowerCase() == "success" && (
          <p className="flex gap-1.5 items-center text-sm w-full text-green-600">
            <Check size="14" /> {message}
          </p>
        )
      )}
    </>
  );
}
